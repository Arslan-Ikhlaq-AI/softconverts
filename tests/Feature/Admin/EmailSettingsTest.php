<?php

use App\Mail\TestEmail;
use App\Models\MailSetting;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia;
use Symfony\Component\Mailer\Exception\TransportException;

beforeEach(function () {
    $this->actingAs(User::factory()->admin()->create());
    $this->form = [
        'host' => 'smtp.example.com',
        'port' => 465,
        'encryption' => 'ssl',
        'username' => 'contact@example.com',
        'password' => 'smtp-secret',
        'from_address' => 'contact@example.com',
        'from_name' => 'SoftConverts',
        'notify_address' => 'team@example.com',
    ];
});

test('the password is stored encrypted and never sent to the browser', function () {
    $this->put(route('email-settings.update'), $this->form)->assertSessionHasNoErrors();

    expect(MailSetting::sole()->password)->toBe('smtp-secret')
        ->and(DB::table('mail_settings')->value('password'))->not->toContain('smtp-secret');

    $this->get(route('email-settings.edit'))
        ->assertOk()
        ->assertDontSee('smtp-secret')
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('email-settings')
            ->where('settings.host', 'smtp.example.com')
            ->missing('settings.password'));
});

test('an empty password keeps the saved one', function () {
    MailSetting::factory()->create();

    $this->put(route('email-settings.update'), [...$this->form, 'password' => '', 'from_name' => 'New name'])
        ->assertSessionHasNoErrors();

    expect(MailSetting::sole())->from_name->toBe('New name')->password->toBe('smtp-secret');
});

test('the saved password is not used for another server or username', function (string $field, string $value) {
    MailSetting::factory()->create();

    $this->put(route('email-settings.update'), [...$this->form, 'password' => '', $field => $value])
        ->assertSessionHasErrors('password');
})->with([['host', 'smtp.other.com'], ['username', 'someone@example.com']]);

test('the password is required the first time', function () {
    $this->put(route('email-settings.update'), [...$this->form, 'password' => ''])->assertSessionHasErrors('password');
});

test('every email uses the saved account', function (string $encryption, string $scheme) {
    MailSetting::factory()->create(['encryption' => $encryption]);

    app()->forgetInstance('mail.manager');
    app('mail.manager');

    expect(config('mail.default'))->toBe('smtp')
        ->and(config('mail.mailers.smtp'))->toMatchArray([
            'scheme' => $scheme,
            'require_tls' => $encryption === 'tls',
            'host' => 'smtp.example.com',
            'username' => 'contact@example.com',
            'password' => 'smtp-secret',
        ])
        ->and(config('mail.from'))->toBe(['address' => 'contact@example.com', 'name' => 'SoftConverts']);
})->with([['ssl', 'smtps'], ['tls', 'smtp']]);

test('a test email records that the settings work, until they change', function () {
    Mail::fake();
    MailSetting::factory()->create();

    $this->post(route('email-settings.test'), ['address' => 'me@example.com'])->assertSessionHasNoErrors();

    Mail::assertSent(TestEmail::class, fn (TestEmail $mail) => $mail->hasTo('me@example.com'));
    expect(MailSetting::sole()->tested_at)->not->toBeNull();

    $this->put(route('email-settings.update'), [...$this->form, 'port' => 587, 'encryption' => 'tls']);
    expect(MailSetting::sole()->tested_at)->toBeNull();
});

test('a failed test shows what the mail server said', function () {
    MailSetting::factory()->create(['tested_at' => now()]);
    Mail::shouldReceive('to->send')->andThrow(new TransportException('Authentication failed'));

    $this->post(route('email-settings.test'), ['address' => 'me@example.com'])
        ->assertSessionHasErrors('address');

    expect(session('errors')->first('address'))->toContain('Authentication failed')
        ->and(MailSetting::sole()->tested_at)->toBeNull();
});
