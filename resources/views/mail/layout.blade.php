<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="color-scheme" content="light">
        <title>@yield('title')</title>
    </head>
    <body style="margin:0;padding:0;background:#f6f5f2;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f5f2;">
            <tr>
                <td align="center" style="padding:32px 16px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background:#ffffff;border-radius:16px;overflow:hidden;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#57544d;">
                        <tr>
                            <td style="background:#0d0d0e;padding:22px 32px;font-size:21px;font-weight:700;letter-spacing:-0.5px;color:#ffffff;">
                                Soft<span style="color:#d9b168;">Converts</span>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding:32px;">
                                <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#141414;">@yield('title')</h1>
                                @yield('content')
                            </td>
                        </tr>
                        <tr>
                            <td style="border-top:1px solid #e5e2db;padding:20px 32px;font-size:13px;color:#767268;">
                                <a href="{{ config('app.url') }}" style="color:#7a5a1f;">{{ config('app.name') }}</a>
                                · System design, development, SEO and marketing
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
</html>
