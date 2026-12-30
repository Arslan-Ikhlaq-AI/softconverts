<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\GoogleSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class GoogleSettingController extends Controller
{
    /**
     * The secret never leaves the server.
     */
    public function edit(): Response
    {
        return Inertia::render('google-settings', [
            'settings' => GoogleSetting::current()?->only(['client_id', 'updated_at']),
            'callback' => route('google.callback'),
            'origin' => url('/'),
        ]);
    }

    /**
     * An empty secret keeps the saved one, as long as the client is the same.
     */
    public function update(Request $request): RedirectResponse
    {
        $settings = GoogleSetting::current() ?? new GoogleSetting;

        $input = $request->validate([
            'client_id' => ['required', 'string', 'max:255', 'regex:/^[\w-]+\.apps\.googleusercontent\.com$/'],
            'client_secret' => [Rule::requiredIf($settings->client_id !== $request->input('client_id')), 'nullable', 'string', 'max:255'],
        ], [
            'client_id.regex' => 'This is not a client ID. It ends with .apps.googleusercontent.com.',
        ], ['client_id' => 'client ID', 'client_secret' => 'client secret']);

        $settings->fill(array_filter($input, filled(...)))->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Google login is on. Try it in a private window.']);

        return back();
    }

    public function destroy(): RedirectResponse
    {
        GoogleSetting::query()->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Google login is off.']);

        return back();
    }
}
