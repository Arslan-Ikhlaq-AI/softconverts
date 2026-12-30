<?php

namespace App\Http\Controllers\Site;

use App\Enums\Platform;
use App\Http\Controllers\Controller;
use App\Models\Download;
use App\Models\Licence;
use App\Models\Release;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class DesktopAppController extends Controller
{
    /**
     * Everybody may read about an app. Only the files need an account.
     */
    public function show(string $app): Response
    {
        return Inertia::render('site/app', ['slug' => $app, 'releases' => $this->releases($app)]);
    }

    /**
     * Starts the download and shows the key and what to do next.
     */
    public function download(#[CurrentUser] User $user, string $app, Platform $platform): Response
    {
        $release = Release::latestFor($app, $platform);
        $licence = Licence::trialFor($user, $app);

        return Inertia::render('site/app-download', [
            'slug' => $app,
            'platform' => $platform,
            'release' => $release,
            'licence' => [...$licence->only(['status', 'trial_days', 'expires_at']), 'key' => $licence->key],
            // Works without a browser session, for one hour, and still counts for this customer
            'command' => $release && $platform === Platform::Linux ? sprintf(
                'curl -fL -o /tmp/%1$s "%2$s" && sudo apt install -y /tmp/%1$s',
                $release->file_name,
                // Signed without the domain, because a proxy may change https to http on the way in
                url(URL::temporarySignedRoute('apps.command', now()->addHour(), ['release' => $release->id, 'user' => $user->id], absolute: false)),
            ) : null,
        ]);
    }

    public function file(Request $request, #[CurrentUser] User $user, Release $release): BinaryFileResponse
    {
        return $this->send($request, $release, $user->id, 'website');
    }

    /**
     * Looks up both only here, after the signature is checked: a changed link must not show who exists.
     */
    public function command(Request $request, int $release, int $user): BinaryFileResponse
    {
        return $this->send($request, Release::findOrFail($release), User::findOrFail($user)->id, 'command');
    }

    /**
     * @param  'website'|'command'  $via
     */
    private function send(Request $request, Release $release, int $userId, string $via): BinaryFileResponse
    {
        abort_unless(Storage::disk('local')->exists($release->path), 404);

        Download::record($request, $release, $userId, $via);

        return response()->download(Storage::disk('local')->path($release->path), $release->file_name, [
            'Content-Type' => 'application/octet-stream',
        ]);
    }

    /**
     * @return list<array{platform: string, version: string, size: int, date: string|null}>
     */
    private function releases(string $app): array
    {
        return array_values(Release::current($app)->map(fn (Release $release): array => [
            'platform' => $release->platform->value,
            'version' => $release->version,
            'size' => $release->size,
            'date' => $release->created_at?->toIso8601String(),
        ])->all());
    }
}
