<?php

use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\HandleInertiaRequests;
use App\Http\Middleware\SecurityHeaders;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);

        $middleware->append(SecurityHeaders::class);

        $middleware->web(append: [
            HandleAppearance::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        // Whoever is logged in is taken back to their own start page. Visitors and
        // search engines still see the error page, with its real status.
        $exceptions->render(function (NotFoundHttpException|AccessDeniedHttpException $e, Request $request) {
            $user = $request->hasSession() ? $request->user() : null;
            $isPage = $request->isMethod('GET') && ! $request->is('api/*')
                && ($request->hasHeader('X-Inertia') || str_contains((string) $request->header('Accept'), 'text/html'));

            if ($user === null || ! $isPage || $request->routeIs('home', 'dashboard') && $user->is_admin) {
                return null;
            }

            return redirect()->route($user->is_admin ? 'dashboard' : 'home');
        });
    })->create();
