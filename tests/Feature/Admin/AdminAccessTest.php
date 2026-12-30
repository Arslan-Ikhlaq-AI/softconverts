<?php

use App\Models\Licence;
use App\Models\ProjectEnquiry;
use App\Models\Release;
use App\Models\User;

test('only admins can open the admin panel', function (string $method, string $route) {
    $url = route($route, match (true) {
        str_starts_with($route, 'enquiries.') => ProjectEnquiry::factory()->create(),
        in_array($route, ['licences.show', 'licences.update', 'licences.extend', 'licences.block']) => Licence::factory()->create(),
        in_array($route, ['customers.show', 'customers.password']) => User::factory()->create(),
        $route === 'releases.destroy' => Release::factory()->create(),
        default => [],
    });

    $this->call($method, $url)->assertRedirect(route('login'));

    $this->actingAs(User::factory()->create());
    $response = $this->call($method, $url);
    $method === 'GET' ? $response->assertRedirect(route('home')) : $response->assertForbidden();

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
    ['GET', 'licences.index'],
    ['POST', 'licences.store'],
    ['GET', 'licences.show'],
    ['PUT', 'licences.update'],
    ['POST', 'licences.extend'],
    ['PUT', 'licences.block'],
    ['GET', 'customers.index'],
    ['GET', 'customers.show'],
    ['PUT', 'customers.password'],
    ['GET', 'google-settings.edit'],
    ['PUT', 'google-settings.update'],
    ['DELETE', 'google-settings.destroy'],
    ['GET', 'downloads'],
    ['GET', 'releases.index'],
    ['POST', 'releases.store'],
    ['DELETE', 'releases.destroy'],
]);

test('whoever signs up on the website is never an admin', function () {
    $this->post('/register', [
        'name' => 'Ali Raza', 'email' => 'ali@example.com', 'phone' => '0300 1234567', 'company' => 'Ali Book Shop',
        'password' => 'bookshop1', 'password_confirmation' => 'bookshop1', 'is_admin' => true,
    ])->assertSessionHasNoErrors();

    expect(User::sole()->is_admin)->toBeFalse();
    $this->get(route('dashboard'))->assertRedirect(route('home'));
});

test('a command creates an admin who can sign in', function () {
    $this->artisan('admin:create')
        ->expectsQuestion('Name', 'Sara Malik')
        ->expectsQuestion('Email address', 'sara@example.com')
        ->expectsQuestion('Password', 'a-long-password')
        ->expectsQuestion('Password again', 'a-long-password')
        ->assertSuccessful();

    $this->post(route('login.store'), ['email' => 'sara@example.com', 'password' => 'a-long-password'])
        ->assertRedirect(route('account', absolute: false));

    $this->get(route('account'))->assertRedirect(route('dashboard'));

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
