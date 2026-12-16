@php
    /** Set on the public website only. */
    $meta = $page['props']['meta'] ?? null;
    $siteTitle = isset($meta) ? "{$meta['title']} | ".config('app.name') : config('app.name');
@endphp
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        {{-- What is inside is only used when the server does not render the page itself --}}
        <x-inertia::head>
            <title data-inertia="">{{ $siteTitle }}</title>
            @if ($meta)
                <meta data-inertia="description" name="description" content="{{ $meta['description'] }}">
                <link data-inertia="canonical" rel="canonical" href="{{ $meta['url'] }}">
            @endif
        </x-inertia::head>
        @if ($meta)
            <meta property="og:site_name" content="{{ config('app.name') }}">
            <meta property="og:type" content="{{ isset($meta['published']) ? 'article' : 'website' }}">
            <meta property="og:title" content="{{ $meta['title'] }}">
            <meta property="og:description" content="{{ $meta['description'] }}">
            <meta property="og:url" content="{{ $meta['url'] }}">
            <meta property="og:image" content="{{ $meta['image'] }}">
            <meta property="og:image:width" content="1200">
            <meta property="og:image:height" content="630">
            <meta name="twitter:card" content="summary_large_image">
            <script type="application/ld+json">
                {!! json_encode(App\Support\SiteContent::structuredData($meta), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}
            </script>
        @else
            <meta name="robots" content="noindex">
        @endif
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
