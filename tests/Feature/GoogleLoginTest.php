<?php

use App\Enums\Platform;
use App\Models\GoogleSetting;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User as GoogleUser;

function googleSays(array $more = []): void
{
    $raw = ['sub' => 'g-1', 'name' => 'Ali Raza', 'email' => 'Ali@Example.com', 'email_verified' => true, ...$more];

    Socialite::fake('google', (new GoogleUser)->setRaw($raw)->map(['id' => $raw['sub'], 'name' => $raw['name'], 'email' => $raw['email']]));
}

beforeEach(function () {
    GoogleSetting::create(['client_id' => '1-a.apps.googleusercontent.com', 'client_secret' => 'google-secret']);
    $this->callback = route('google.callback', ['code' => 'x', 'state' => 'y']);
});

test('a new customer logs in with Google, tells about the shop and returns to the download', function () {
    googleSays();
    $download = route('apps.download', ['soft-stationery', Platform::Windows]);

    $this->get($download)->assertRedirect(route('login'));
    $this->get($this->callback)->assertRedirect(route('account.details.edit'));

    $user = User::sole();
    expect($user)->email->toBe('ali@example.com')->is_admin->toBeFalse()->has_password->toBeFalse()->google_id->toBe('g-1')
        ->and($user->email_verified_at)->not->toBeNull();

    // the shop may be skipped
    $this->get(route('account.details.edit'))->assertInertia(fn (AssertableInertia $page) => $page->where('next', $download));

    $this->put(route('account.details.update'), ['phone' => 'abc'])->assertSessionHasErrors('phone');
    $this->put(route('account.details.update'), ['phone' => '0300 1234567', 'company' => 'Ali Books', 'is_admin' => true])->assertRedirect($download);
    expect($user->fresh())->company->toBe('Ali Books')->is_admin->toBeFalse();

    $this->post(route('logout'));
    $this->get($this->callback)->assertRedirect(route('account'));
    expect(User::count())->toBe(1);

    $this->put(route('account.details.update'), ['phone' => '', 'company' => ''])->assertSessionHasNoErrors();
});

test('the shop is optional when registering, the phone number is not', function () {
    $form = ['name' => 'Ali Raza', 'email' => 'ali@example.com', 'password' => 'bookshop1', 'password_confirmation' => 'bookshop1'];

    $this->post('/register', $form)->assertSessionHasErrors('phone')->assertSessionDoesntHaveErrors('company');
    $this->post('/register', [...$form, 'phone' => '0300 1234567', 'company' => ''])->assertSessionHasNoErrors();
    expect(User::sole()->company)->toBeNull();
});

test('a confirmed account keeps its password when Google is added', function () {
    googleSays();
    $user = User::factory()->create(['email' => 'ali@example.com', 'phone' => '03001234567', 'company' => 'Ali Books', 'password' => 'bookshop1']);

    $this->get($this->callback)->assertRedirect(route('account'));

    $this->assertAuthenticatedAs($user);
    expect($user->fresh())->google_id->toBe('g-1')->has_password->toBeTrue()
        ->and(Hash::check('bookshop1', $user->fresh()->password))->toBeTrue();
});

test('an account that somebody made with an address they never proved goes to the owner of the address', function () {
    googleSays();
    $user = User::factory()->unverified()->create(['email' => 'ali@example.com', 'password' => 'stranger1']);

    $this->get($this->callback);

    expect(Hash::check('stranger1', $user->fresh()->password))->toBeFalse()
        ->and($user->fresh()->has_password)->toBeFalse()
        ->and($user->fresh()->email_verified_at)->not->toBeNull();
});

test('Google never opens an admin account', function () {
    googleSays();
    User::factory()->admin()->create(['email' => 'ali@example.com']);

    $this->get($this->callback)->assertRedirect(route('login'))->assertSessionHasErrors('google');
    $this->assertGuest();
});

test('an address that Google has not confirmed is refused', function () {
    googleSays(['email_verified' => false]);

    $this->get($this->callback)->assertRedirect(route('login'))->assertSessionHasErrors('google');
    expect(User::count())->toBe(0);
});

test('somebody who cancels at Google returns to the login page', function () {
    $this->get(route('google.callback', ['error' => 'access_denied']))->assertRedirect(route('login'))->assertSessionHasErrors('google');
});

test('the button goes to Google and is only there when it is set up', function () {
    $this->get(route('login'))->assertInertia(fn (AssertableInertia $page) => $page->where('google', true));

    parse_str((string) parse_url((string) $this->get(route('google.redirect'))->headers->get('Location'), PHP_URL_QUERY), $query);
    expect($query)->client_id->toBe('1-a.apps.googleusercontent.com')->redirect_uri->toBe(route('google.callback'))->state->not->toBeEmpty();

    GoogleSetting::query()->delete();
    $this->get(route('login'))->assertInertia(fn (AssertableInertia $page) => $page->where('google', false));
    $this->get(route('google.redirect'))->assertRedirect(route('login'));
});

test('the Google secret is stored encrypted and never sent to the browser', function () {
    $this->actingAs(User::factory()->admin()->create());

    expect(DB::table('google_settings')->value('client_secret'))->not->toContain('google-secret');
    $this->get(route('google-settings.edit'))->assertOk()->assertDontSee('google-secret');

    $this->put(route('google-settings.update'), ['client_id' => 'wrong', 'client_secret' => 'x'])->assertSessionHasErrors('client_id');
    $this->put(route('google-settings.update'), ['client_id' => '2-b.apps.googleusercontent.com'])->assertSessionHasErrors('client_secret');
    $this->put(route('google-settings.update'), ['client_id' => '1-a.apps.googleusercontent.com', 'client_secret' => ''])->assertSessionHasNoErrors();
    expect(GoogleSetting::sole()->client_secret)->toBe('google-secret');

    $this->delete(route('google-settings.destroy'));
    expect(GoogleSetting::count())->toBe(0);
});

test('an admin gives a customer a new website password', function () {
    config(['session.driver' => 'database']);
    $customer = User::factory()->create(['email' => 'ali@example.com', 'password' => 'forgotten1']);
    DB::table('sessions')->insert(['id' => 'old', 'user_id' => $customer->id, 'payload' => '', 'last_activity' => time()]);
    $this->actingAs($admin = User::factory()->admin()->create());

    $this->put(route('customers.password', $customer), ['password' => 'short'])->assertSessionHasErrors('password');
    $this->put(route('customers.password', $customer), ['password' => 'kmtw-7294-hxpr'])->assertSessionHasNoErrors();
    expect(DB::table('sessions')->where('id', 'old')->exists())->toBeFalse();

    $before = $admin->password;
    $this->put(route('customers.password', $admin), ['password' => 'kmtw-7294-hxpr']);
    expect($admin->fresh()->password)->toBe($before);

    $this->post(route('logout'));
    $this->post(route('login.store'), ['email' => 'ali@example.com', 'password' => 'forgotten1']);
    $this->assertGuest();
    $this->post(route('login.store'), ['email' => 'ali@example.com', 'password' => 'kmtw-7294-hxpr'])->assertRedirect(route('account'));
});
