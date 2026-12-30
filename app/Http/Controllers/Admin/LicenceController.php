<?php

namespace App\Http\Controllers\Admin;

use App\Enums\LicenceKind;
use App\Enums\LicenceStatus;
use App\Http\Controllers\Controller;
use App\Mail\LicenceReady;
use App\Models\Licence;
use App\Models\LicenceDevice;
use App\Models\MailSetting;
use App\Models\User;
use App\Support\SiteContent;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

class LicenceController extends Controller
{
    public function index(Request $request): Response
    {
        $status = LicenceStatus::tryFrom($request->string('status')->value());
        $app = $request->string('app')->value();
        $search = $request->string('search')->trim()->value();

        $licences = Licence::query()
            ->when($app !== '', fn ($query) => $query->where('app', $app))
            ->when($search !== '', fn ($query) => $query->where(fn ($query) => $query
                ->whereAny(['shop_name', 'key_end', 'note'], 'like', "%{$search}%")
                ->orWhereHas('user', fn ($query) => $query->whereAny(['name', 'email', 'phone', 'company'], 'like', "%{$search}%"))));

        return Inertia::render('licences/index', [
            'licences' => (clone $licences)
                ->when($status, fn ($query) => Licence::whereStatus($query, $status))
                ->with('user:id,name,email,company')
                ->withCount(['devices' => fn ($query) => $query->whereNull('released_at')])
                ->withMax('devices', 'last_seen_at')
                ->latest('id')
                ->paginate(20)
                ->withQueryString(),
            'counts' => collect(LicenceStatus::cases())->mapWithKeys(fn (LicenceStatus $case) => [
                $case->value => (clone $licences)->tap(fn ($query) => Licence::whereStatus($query, $case))->count(),
            ]),
            'apps' => SiteContent::apps(),
            'filters' => ['status' => $status, 'app' => $app, 'search' => $search],
        ]);
    }

    public function show(Licence $licence): Response
    {
        return Inertia::render('licences/show', [
            'licence' => [
                ...$licence->load(['user:id,name,email,phone,company', 'devices' => fn ($query) => $query->latest('last_seen_at')])->toArray(),
                'key' => $licence->key,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->merge(['email' => strtolower($request->string('email')->trim()->value()) ?: null]);

        $input = $request->validate([
            'app' => ['required', Rule::in(SiteContent::slugs('apps'))],
            'email' => ['nullable', 'email', Rule::exists(User::class, 'email')],
            ...$this->rules(),
        ], ['email.exists' => 'No customer has this email address. Leave it empty, or ask them to register first.']);

        $licence = Licence::create([
            'user_id' => isset($input['email']) ? User::where('email', $input['email'])->value('id') : null,
            'app' => $input['app'],
            'kind' => LicenceKind::Full,
            'max_devices' => $input['max_devices'],
            'expires_at' => $input['expires_at'] ?? null,
            'amount' => $input['amount'] ?? null,
            'paid_at' => isset($input['amount']) ? now() : null,
            'note' => $input['note'] ?? null,
        ]);

        $this->done('Licence created.', $licence, $request->boolean('send_email'));

        return to_route('licences.show', $licence);
    }

    /**
     * Turns a trial into a full licence, or changes one. The key stays the same,
     * so an app that is already running unlocks by itself.
     */
    public function update(Request $request, Licence $licence): RedirectResponse
    {
        $input = $request->validate($this->rules());
        $wasTrial = $licence->kind === LicenceKind::Trial;

        $licence->update([
            'kind' => LicenceKind::Full,
            'max_devices' => $input['max_devices'],
            'expires_at' => $input['expires_at'] ?? null,
            'amount' => $input['amount'] ?? null,
            'paid_at' => isset($input['amount']) ? ($licence->paid_at ?? now()) : null,
            'note' => $input['note'] ?? null,
        ]);

        $this->done($wasTrial ? 'Full licence activated.' : 'Licence saved.', $licence, $request->boolean('send_email'));

        return back();
    }

    /**
     * Gives a trial more days, also when it has already ended.
     */
    public function extend(Request $request, Licence $licence): RedirectResponse
    {
        abort_unless($licence->kind === LicenceKind::Trial, 422);

        $days = (int) $request->validate(['days' => ['required', 'integer', 'min:1', 'max:90']])['days'];

        $licence->update($licence->expires_at === null
            ? ['trial_days' => $licence->trial_days + $days]
            : ['expires_at' => ($licence->expires_at->isPast() ? now() : $licence->expires_at)->addDays($days)]);

        $this->done("Trial extended by {$days} days.");

        return back();
    }

    public function block(Request $request, Licence $licence): RedirectResponse
    {
        $blocked = $request->validate(['blocked' => ['required', 'boolean']])['blocked'];
        $licence->update(['blocked_at' => $blocked ? now() : null]);

        $this->done($blocked ? 'Licence blocked.' : 'Licence works again.');

        return back();
    }

    /**
     * Frees the place of a computer, so that the key can be used on another one.
     */
    public function release(Licence $licence, LicenceDevice $device): RedirectResponse
    {
        abort_unless($device->licence_id === $licence->id, 404);

        $device->update(['released_at' => now()]);

        $this->done('Computer removed. The key can be used on another one.');

        return back();
    }

    /**
     * @return array<string, list<string>>
     */
    private function rules(): array
    {
        return [
            'max_devices' => ['required', 'integer', 'min:1', 'max:100'],
            'expires_at' => ['nullable', 'date', 'after:today'],
            'amount' => ['nullable', 'integer', 'min:0', 'max:1000000000'],
            'note' => ['nullable', 'string', 'max:2000'],
        ];
    }

    private function done(string $message, ?Licence $licence = null, bool $email = false): void
    {
        $toast = ['type' => 'success', 'message' => $message];

        if ($email && $licence?->user && ! MailSetting::current()) {
            $toast = ['type' => 'warning', 'message' => $message.' Email is not set up yet, so copy the key and send it yourself.'];
        } elseif ($email && $licence?->user) {
            try {
                Mail::to($licence->user->email)->send(new LicenceReady($licence));
                $toast['message'] .= ' The key was emailed.';
            } catch (TransportExceptionInterface $exception) {
                report($exception);
                $toast = ['type' => 'warning', 'message' => $message.' The email could not be sent. Copy the key and send it yourself.'];
            }
        }

        Inertia::flash('toast', $toast);
    }
}
