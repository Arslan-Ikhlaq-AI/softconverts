<?php

namespace App\Providers;

use App\Models\MailSetting;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configureMail();

        Gate::define('access-admin', fn (User $user): bool => $user->is_admin);

        RateLimiter::for('licences', fn (Request $request): Limit => Limit::perMinute(30)
            // Many shops can share one address, so each computer counts for itself
            ->by($request->ip().'|'.$request->string('device_id')->limit(64, '')));

        RateLimiter::for('enquiries', fn (Request $request): array => array_map(
            fn (Limit $limit) => $limit->response(fn () => back()->withErrors([
                'message' => 'You have sent several messages in a short time. Please try again later.',
            ])),
            [
                Limit::perMinute(5)->by('ip:'.$request->ip()),
                // Each enquiry sends a confirmation, so this stops the form from flooding one inbox.
                Limit::perHour(5)->by('email:'.Str::lower($request->string('email')->value())),
            ],
        ));
    }

    /**
     * Send every email with the account from the admin panel, once there is one.
     */
    protected function configureMail(): void
    {
        $this->callAfterResolving('mail.manager', fn () => MailSetting::current()?->apply());
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        // Links in emails and the sitemap stay on https behind a proxy as well.
        URL::forceHttps(str_starts_with((string) config('app.url'), 'https://'));

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
