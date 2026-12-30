<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\GoogleSetting;
use App\Models\User;
use GuzzleHttp\Exception\GuzzleException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Laravel\Socialite\Two\InvalidStateException;
use Laravel\Socialite\Two\User as GoogleUser;
use Symfony\Component\HttpFoundation\RedirectResponse;

/**
 * Customers may log in with Google. The team does not: a stolen Google account must not open the admin panel.
 */
class GoogleLoginController extends Controller
{
    public function redirect(): RedirectResponse
    {
        return GoogleSetting::current()?->provider()->redirect() ?? to_route('login');
    }

    public function callback(Request $request): RedirectResponse
    {
        $settings = GoogleSetting::current();

        if ($settings === null || ! $request->has('code')) {
            return $this->refuse('You did not finish the Google login. Try again, or use your email and password.');
        }

        try {
            $google = $settings->provider()->user();
        } catch (InvalidStateException|GuzzleException $exception) {
            report($exception);

            return $this->refuse('Google login did not work. Try again, or use your email and password.');
        }

        // An address that Google did not check could belong to somebody else
        if (! $google instanceof GoogleUser || ! $google->getEmail() || ! filter_var($google->user['email_verified'] ?? false, FILTER_VALIDATE_BOOL)) {
            return $this->refuse('Google has not confirmed the email address of this account.');
        }

        $user = User::where('google_id', $google->getId())->first() ?? User::where('email', Str::lower($google->getEmail()))->first();

        if ($user?->is_admin || $user?->two_factor_confirmed_at) {
            return $this->refuse('This account logs in with its email and password.');
        }

        if ($user?->google_id && $user->google_id !== $google->getId()) {
            return $this->refuse('This email address belongs to another Google account. Please contact us.');
        }

        $user = $user === null ? $this->register($google) : $this->connect($user, $google);

        Auth::login($user, remember: true);
        $request->session()->regenerate();

        return $user->wasRecentlyCreated ? to_route('account.details.edit') : redirect()->intended(route('account'));
    }

    private function register(GoogleUser $google): User
    {
        $user = new User(['name' => $google->getName() ?: 'Customer', 'email' => Str::lower((string) $google->getEmail()), 'password' => Str::random(60)]);
        $user->forceFill(['google_id' => $google->getId(), 'has_password' => false, 'email_verified_at' => now()])->save();

        return $user;
    }

    private function connect(User $user, GoogleUser $google): User
    {
        if ($user->google_id !== null) {
            return $user;
        }

        // Nobody had proved that this address was theirs, so whoever made the account may be a
        // stranger. The owner of the address takes it over and earlier ways in stop working.
        if ($user->email_verified_at === null) {
            $user->passkeys()->delete();
            $user->changePassword(Str::random(60));
            $user->forceFill(['has_password' => false, 'email_verified_at' => now()]);
        }

        $user->google_id = $google->getId();
        $user->save();

        return $user;
    }

    private function refuse(string $why): RedirectResponse
    {
        return to_route('login')->withErrors(['google' => $why]);
    }
}
