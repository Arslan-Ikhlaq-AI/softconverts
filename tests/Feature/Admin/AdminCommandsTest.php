<?php

use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Support\Facades\Hash;

test('an admin account can get a new password', function () {
    $user = User::factory()->admin()->create(['email' => 'sara@example.com']);

    $this->artisan('admin:password', ['email' => 'sara@example.com'])
        ->expectsQuestion('New password', 'A-long-enough-1')
        ->expectsQuestion('New password again', 'A-long-enough-1')
        ->assertSuccessful();

    expect(Hash::check('A-long-enough-1', $user->refresh()->password))->toBeTrue();
});

test('the word password is refused, and so is a password typed differently twice', function (string $first, string $second) {
    $user = User::factory()->admin()->create(['email' => 'sara@example.com', 'password' => 'the-old-password']);

    $this->artisan('admin:password', ['email' => 'sara@example.com'])
        ->expectsQuestion('New password', $first)
        ->expectsQuestion('New password again', $second)
        ->assertFailed();

    expect(Hash::check('the-old-password', $user->refresh()->password))->toBeTrue();
})->with([['password', 'password'], ['A-long-enough-1', 'A-long-enough-2']]);

test('only admin accounts can be changed this way', function () {
    User::factory()->create(['email' => 'sara@example.com']);

    $this->artisan('admin:password', ['email' => 'sara@example.com'])->assertFailed();
});

test('a starter password is found before the site goes live', function () {
    $user = User::factory()->admin()->create(['password' => 'password']);

    $this->artisan('admin:check')->expectsOutputToContain($user->email)->assertFailed();

    $user->update(['password' => 'A-long-enough-1']);

    $this->artisan('admin:check')->assertSuccessful();
});

test('seeding the live server adds no test account', function () {
    $this->app->detectEnvironment(fn () => 'production');

    (new DatabaseSeeder)->run();

    expect(User::count())->toBe(0);
});
