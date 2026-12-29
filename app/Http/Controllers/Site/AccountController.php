<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\Download;
use App\Models\Licence;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Where everybody lands after signing in. The team goes on to the admin panel.
 */
class AccountController extends Controller
{
    public function __invoke(#[CurrentUser] User $user): Response|RedirectResponse
    {
        if ($user->is_admin) {
            return to_route('dashboard');
        }

        return Inertia::render('site/account', [
            'licences' => Licence::where('user_id', $user->id)
                ->with(['devices' => fn ($query) => $query->whereNull('released_at')])
                ->latest('id')
                ->get()
                ->map(fn (Licence $licence): array => [
                    ...$licence->only(['id', 'app', 'app_name', 'kind', 'status', 'trial_days', 'expires_at', 'max_devices']),
                    'key' => $licence->key,
                    'devices' => $licence->devices->map->only(['id', 'name', 'platform', 'last_seen_at']),
                ]),
            'downloads' => Download::where('user_id', $user->id)
                ->latest('id')
                ->limit(10)
                ->get(['id', 'app', 'platform', 'version', 'created_at']),
        ]);
    }
}
