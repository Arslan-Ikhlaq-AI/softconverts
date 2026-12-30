<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateMailSettingRequest;
use App\Mail\TestEmail;
use App\Models\MailSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

class MailSettingController extends Controller
{
    /**
     * Show the SMTP settings. The password never leaves the server.
     */
    public function edit(): Response
    {
        return Inertia::render('email-settings', ['settings' => MailSetting::current()]);
    }

    /**
     * Save the SMTP settings. An empty password keeps the saved one.
     */
    public function update(UpdateMailSettingRequest $request): RedirectResponse
    {
        $settings = MailSetting::current() ?? new MailSetting;

        $settings->fill(array_filter($request->validated(), filled(...)));

        // Any change means the last test no longer says anything.
        if ($settings->isDirty()) {
            $settings->tested_at = null;
        }

        $settings->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Email settings saved.']);

        return back();
    }

    /**
     * Send a test email with the saved settings.
     */
    public function test(Request $request): RedirectResponse
    {
        $address = $request->validate(['address' => ['required', 'email']])['address'];
        $settings = MailSetting::query()->firstOrFail();

        try {
            Mail::to($address)->send(new TestEmail);
        } catch (TransportExceptionInterface $exception) {
            $settings->update(['tested_at' => null]);

            throw ValidationException::withMessages([
                'address' => "The test was not sent. Check the host, username and password. The mail server said: {$exception->getMessage()}",
            ]);
        }

        $settings->update(['tested_at' => now()]);

        Inertia::flash('toast', ['type' => 'success', 'message' => "Test email sent to {$address}."]);

        return back();
    }
}
