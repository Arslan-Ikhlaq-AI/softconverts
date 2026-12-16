{{-- Kept apart from the app's scripts, styles and database, so it still opens when one of them is the problem. --}}
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="robots" content="noindex">
        <title>@yield('title') | SoftConverts</title>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        {{-- The fonts come from the build, so leave them out when the server itself has a problem --}}
        @if ((int) trim($__env->yieldContent('code')) < 500)
            @fonts
        @endif
        <style>
            * { box-sizing: border-box; margin: 0; }
            body { min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 44px; padding: 40px 20px; background: radial-gradient(700px 480px at 50% -10%, #d9b1682b, transparent), linear-gradient(180deg, #131211, #0d0d0e 420px); color: #a9a59b; font: 400 18px/1.7 Poppins, ui-sans-serif, system-ui, sans-serif; text-align: center; }
            a { color: #fff; text-underline-offset: 6px; }
            a:focus-visible { outline: 3px solid #d9b168; outline-offset: 4px; border-radius: 8px; }
            .logo { display: inline-flex; align-items: center; gap: 12px; font-size: 24px; font-weight: 600; letter-spacing: -0.035em; text-decoration: none; }
            .logo span, .code { color: #d9b168; }
            .code { font-size: 15px; font-weight: 500; }
            h1 { max-width: 16ch; margin: 10px auto 18px; color: #fff; font-size: clamp(2.2rem, 5.4vw, 4rem); font-weight: 600; line-height: 1.12; letter-spacing: -0.035em; text-wrap: balance; }
            main p { max-width: 44ch; margin-inline: auto; }
            nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 16px 28px; margin-top: 34px; font-size: 17px; font-weight: 500; }
            nav a:first-child { padding: 13px 24px; border-radius: 100px; background: linear-gradient(180deg, #efd598, #cfa44f); color: #141414; font-weight: 600; text-decoration: none; }
        </style>
    </head>
    <body>
        <header>
            <a class="logo" href="/">
                <svg width="38" height="38" viewBox="0 0 32 32" fill="none" stroke-width="3.2" stroke-linecap="round" aria-hidden="true">
                    <path d="M19 3.6L7.3 11.19A2.4 2.4 0 0 0 7.3 15.21L13.2 19.04" stroke="#d9b168" />
                    <path d="M13 28.4L24.7 20.81A2.4 2.4 0 0 0 24.7 16.79L18.8 12.96" stroke="#fff" />
                </svg>
                <div>Soft<span>Converts</span></div>
            </a>
        </header>
        <main>
            <p class="code">Error @yield('code')</p>
            <h1>@yield('title')</h1>
            <p>@yield('message')</p>
            <nav aria-label="Where to go next">
                @section('links')
                    <a href="/">Go to the home page</a>
                    <a href="/work">See our work</a>
                    <a href="/contact">Contact us</a>
                @show
            </nav>
        </main>
    </body>
</html>
