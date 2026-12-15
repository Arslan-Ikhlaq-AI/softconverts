<?php

use App\Models\ProjectEnquiry;
use App\Models\User;

test('only admins can open the admin panel', function (string $method, string $route) {
    $url = route($route, str_starts_with($route, 'enquiries.') ? ProjectEnquiry::factory()->create() : []);

    $this->call($method, $url)->assertRedirect(route('login'));

    $this->actingAs(User::factory()->create());
    $this->call($method, $url)->assertForbidden();

    expect(ProjectEnquiry::where('status', '!=', 'new')->exists())->toBeFalse();
})->with([
    ['GET', 'dashboard'],
    ['GET', 'enquiries.index'],
    ['GET', 'enquiries.show'],
    ['PATCH', 'enquiries.update'],
    ['DELETE', 'enquiries.destroy'],
    ['POST', 'enquiries.replies.store'],
    ['POST', 'enquiries.emails.store'],
    ['GET', 'email-settings.edit'],
    ['PUT', 'email-settings.update'],
    ['POST', 'email-settings.test'],
]);

test('strangers cannot create an account', function () {
    $this->get('/register')->assertNotFound();
    $this->post('/register')->assertNotFound();
});

test('a command creates an admin who can sign in', function () {
    $this->artisan('admin:create')
        ->expectsQuestion('Name', 'Sara Malik')
        ->expectsQuestion('Email address', 'sara@example.com')
        ->expectsQuestion('Password', 'a-long-password')
        ->expectsQuestion('Password again', 'a-long-password')
        ->assertSuccessful();

    $this->post(route('login.store'), ['email' => 'sara@example.com', 'password' => 'a-long-password'])
        ->assertRedirect(route('dashboard', absolute: false));

    $this->get(route('dashboard'))->assertOk();
});

test('the command refuses an email address that is taken', function () {
    User::factory()->create(['email' => 'sara@example.com']);

    $this->artisan('admin:create')
        ->expectsQuestion('Name', 'Sara Malik')
        ->expectsQuestion('Email address', 'sara@example.com')
        ->expectsQuestion('Password', 'a-long-password')
        ->expectsQuestion('Password again', 'a-long-password')
        ->assertFailed();

    expect(User::where('is_admin', true)->exists())->toBeFalse();
});
