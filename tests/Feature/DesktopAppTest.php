<?php

use App\Enums\LicenceKind;
use App\Enums\LicenceStatus;
use App\Enums\Platform;
use App\Mail\LicenceReady;
use App\Models\Download;
use App\Models\Licence;
use App\Models\MailSetting;
use App\Models\Release;
use App\Models\User;
use App\Support\LicenceSigner;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia;

beforeEach(function () {
    Storage::fake('local');
    config(['licences.private_key' => sys_get_temp_dir().'/licence-test-'.getmypid().'.key']);

    if (! is_file(LicenceSigner::path())) {
        LicenceSigner::create();
    }
});

afterAll(fn () => @unlink(sys_get_temp_dir().'/licence-test-'.getmypid().'.key'));

function publish(Platform $platform = Platform::Windows, string $version = '2.1.0'): Release
{
    $file = (string) tempnam(sys_get_temp_dir(), 'app');
    file_put_contents($file, 'installer');

    return tap(Release::publish('soft-stationery', $platform, $version, $file), fn () => unlink($file));
}

/**
 * @return array<string, string>
 */
function computer(Licence $licence, string $name = 'one', array $more = []): array
{
    return ['app' => $licence->app, 'key' => $licence->key, 'device_id' => hash('sha256', $name), 'device_name' => $name, 'platform' => 'windows', 'app_version' => '2.1.0', ...$more];
}

/**
 * Reads a licence the way the desktop app does: only if the signature is right.
 */
function claims(string $token): array
{
    [$payload, $signature] = array_map(fn ($part) => base64_decode(strtr($part, '-_', '+/')), explode('.', $token));
    $public = "-----BEGIN PUBLIC KEY-----\n".chunk_split(LicenceSigner::publicKey(), 64, "\n").'-----END PUBLIC KEY-----';

    expect(openssl_verify($payload, $signature, $public, OPENSSL_ALGO_SHA256))->toBe(1);

    return json_decode($payload, true);
}

test('anybody can read about an app, but only customers get the file', function () {
    $release = publish();

    $this->get(route('apps.show', 'soft-stationery'))->assertOk()->assertInertia(fn (AssertableInertia $page) => $page
        ->component('site/app')->where('releases.0.version', '2.1.0')->missing('releases.0.path'));
    $this->get('/apps/no-such-app')->assertNotFound();

    $this->get(route('apps.download', ['soft-stationery', 'windows']))->assertRedirect(route('login'));
    $this->get(route('apps.file', $release))->assertRedirect(route('login'));
    expect(Download::count())->toBe(0)->and(Licence::count())->toBe(0);
});

test('the addresses with the old name still work', function () {
    $this->get('/apps/stationerydesk')->assertRedirect('/apps/soft-stationery');
    $this->get('/work/stationerydesk')->assertRedirect('/work/soft-stationery');
    $this->get('/work/soft-stationery')->assertOk();
});

test('a visitor registers, returns to the download and gets one trial key', function () {
    $release = publish();
    $this->get(route('apps.download', ['soft-stationery', 'windows']));

    $this->post('/register', [
        'name' => 'Ali Raza', 'email' => 'ALI@example.com', 'phone' => '0300 1234567', 'company' => 'Ali Book Shop',
        'password' => 'bookshop1', 'password_confirmation' => 'bookshop1',
    ])->assertRedirect(route('apps.download', ['soft-stationery', 'windows']));

    $this->get(route('apps.download', ['soft-stationery', 'windows']))->assertOk()->assertInertia(fn (AssertableInertia $page) => $page
        ->where('licence.key', Licence::sole()->key)->where('licence.status', 'unused')->where('command', null));
    $this->get(route('apps.download', ['soft-stationery', 'windows']));
    expect(Licence::count())->toBe(1)->and(Licence::sole()->key)->toMatch('/^SC(-[A-Z0-9]{4}){4}$/');

    $this->get(route('apps.file', $release))->assertDownload('soft-stationery-2.1.0.exe');
    $this->get(route('apps.file', $release), ['Range' => 'bytes=4-8']);
    expect(Download::sole())->via->toBe('website')->platform->toBe(Platform::Windows)->user->company->toBe('Ali Book Shop');
});

test('the registration form explains what is missing', function () {
    $this->post('/register', ['name' => 'A', 'email' => 'a@example.com', 'password' => 'short', 'password_confirmation' => 'short'])
        ->assertSessionHasErrors(['phone', 'company', 'password']);
});

test('the Linux command downloads without a browser and stops working when changed or old', function () {
    $user = User::factory()->create();
    publish(Platform::Linux);

    $command = $this->actingAs($user)->get(route('apps.download', ['soft-stationery', 'linux']))->inertiaProps('command');
    expect($command)->toContain('sudo apt install');
    $url = Str::between($command, '"', '"');
    auth()->logout();

    $this->get($url)->assertDownload('soft-stationery-2.1.0.deb');
    expect(Download::sole())->via->toBe('command')->user_id->toBe($user->id);

    $this->get(str_replace("/for/{$user->id}", '/for/999', $url))->assertForbidden();
    $this->travel(61)->minutes();
    $this->get($url)->assertForbidden();
});

test('a trial lasts seven days from the first use, not from the download', function () {
    $licence = Licence::factory()->create();
    $this->travel(20)->days();

    $claims = claims($this->postJson('/api/licences/activate', computer($licence, more: ['shop_name' => 'Al-Noor']))->assertOk()->json('licence'));
    expect($claims)->kind->toBe('trial')->expires->toBe(now()->addDays(7)->getTimestamp())->device->toBe(hash('sha256', 'one'))
        ->and($licence->fresh())->shop_name->toBe('Al-Noor')->status->toBe(LicenceStatus::Trial);

    $this->travel(3)->days();
    $again = claims($this->postJson('/api/licences/activate', computer($licence))->json('licence'));
    expect($again['expires'])->toBe($claims['expires']);

    $this->travel(5)->days();
    $this->postJson('/api/licences/check', computer($licence))->assertForbidden()->assertJson(['code' => 'expired']);
});

test('one key works on one computer until it is released', function () {
    $licence = Licence::factory()->full()->create();
    $this->postJson('/api/licences/activate', computer($licence))->assertOk();
    $this->postJson('/api/licences/activate', computer($licence, 'two'))->assertForbidden()->assertJson(['code' => 'in_use']);

    $this->actingAs(User::factory()->admin()->create())->delete(route('licences.devices.destroy', [$licence, $licence->devices()->sole()]))->assertRedirect();

    $this->postJson('/api/licences/check', computer($licence))->assertForbidden()->assertJson(['code' => 'released']);
    $this->postJson('/api/licences/activate', computer($licence, 'two'))->assertOk();
    $this->postJson('/api/licences/activate', computer($licence))->assertForbidden()->assertJson(['code' => 'in_use']);
});

test('the same computer cannot start a second free trial', function () {
    $this->postJson('/api/licences/activate', computer(Licence::factory()->create()))->assertOk();
    $this->postJson('/api/licences/activate', computer(Licence::factory()->create()))->assertForbidden()->assertJson(['code' => 'trial_used']);
    $this->postJson('/api/licences/activate', computer(Licence::factory()->full()->create()))->assertOk();
});

test('a wrong key, another app and a blocked licence are refused', function () {
    $licence = Licence::factory()->full()->create();
    $this->postJson('/api/licences/activate', computer($licence, more: ['key' => 'SC-AAAA-AAAA-AAAA-AAAA']))->assertJson(['code' => 'unknown']);
    $this->postJson('/api/licences/activate', computer($licence, more: ['app' => 'other']))->assertJson(['code' => 'unknown']);
    $this->postJson('/api/licences/activate', computer($licence, more: ['key' => strtolower(str_replace('-', ' ', $licence->key))]))->assertOk();

    $admin = User::factory()->admin()->create();
    $this->actingAs($admin)->put(route('licences.block', $licence), ['blocked' => true]);
    $this->postJson('/api/licences/check', computer($licence))->assertForbidden()->assertJson(['code' => 'blocked']);
    $this->put(route('licences.block', $licence), ['blocked' => false]);
    $this->postJson('/api/licences/check', computer($licence))->assertOk();
});

test('an admin turns an ended trial into a full licence with the same key', function () {
    Mail::fake();
    MailSetting::factory()->create();
    $licence = Licence::factory()->create();
    $this->postJson('/api/licences/activate', computer($licence));
    $this->travel(10)->days();
    expect($licence->fresh()?->status)->toBe(LicenceStatus::Expired);

    $this->actingAs(User::factory()->admin()->create())
        ->put(route('licences.update', $licence), ['max_devices' => 1, 'amount' => 50000, 'send_email' => true])->assertSessionHasNoErrors();

    $claims = claims($this->postJson('/api/licences/check', computer($licence))->assertOk()->json('licence'));
    expect($claims)->kind->toBe('full')->expires->toBeNull()
        ->and($licence->fresh())->kind->toBe(LicenceKind::Full)->key->toBe($licence->key)->amount->toBe(50000)->paid_at->not->toBeNull();
    Mail::assertSent(LicenceReady::class, fn (LicenceReady $mail) => str_contains($mail->render(), $licence->key));
});

test('nobody is told that a key was emailed when email is not set up', function () {
    Mail::fake();
    $licence = Licence::factory()->create();

    $this->actingAs(User::factory()->admin()->create())
        ->put(route('licences.update', $licence), ['max_devices' => 1, 'send_email' => true])
        ->assertInertiaFlash('toast.type', 'warning');

    Mail::assertNothingSent();
});

test('an admin can extend a trial before and after it ends', function () {
    $this->actingAs(User::factory()->admin()->create());
    $licence = Licence::factory()->create();
    $this->post(route('licences.extend', $licence), ['days' => 3]);
    $this->postJson('/api/licences/activate', computer($licence))->assertOk();
    expect((int) round(now()->diffInDays($licence->fresh()?->expires_at)))->toBe(10);

    $this->travel(12)->days();
    $this->post(route('licences.extend', $licence), ['days' => 2]);
    $this->postJson('/api/licences/check', computer($licence))->assertOk();
});

test('an admin creates a licence for a customer or for nobody in particular', function () {
    $this->actingAs(User::factory()->admin()->create());
    $customer = User::factory()->create(['email' => 'shop@example.com']);

    $this->post(route('licences.store'), ['app' => 'soft-stationery', 'email' => 'Shop@example.com', 'max_devices' => 2, 'amount' => 100000])->assertSessionHasNoErrors();
    $this->post(route('licences.store'), ['app' => 'soft-stationery', 'max_devices' => 1, 'note' => 'Cash, by phone'])->assertSessionHasNoErrors();
    $this->post(route('licences.store'), ['app' => 'soft-stationery', 'email' => 'nobody@example.com', 'max_devices' => 1])->assertSessionHasErrors('email');

    expect(Licence::oldest('id')->first())->user_id->toBe($customer->id)->max_devices->toBe(2)->and(Licence::count())->toBe(2);
});

test('the admin pages list customers, licences, downloads and versions', function () {
    $this->actingAs(User::factory()->admin()->create());
    $licence = Licence::factory()->create();
    publish();

    $this->get(route('licences.index', ['status' => 'unused', 'search' => $licence->user?->email]))->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->has('licences.data', 1)->missing('licences.data.0.key')->where('counts.unused', 1));
    $this->get(route('licences.show', $licence))->assertInertia(fn (AssertableInertia $page) => $page->where('licence.key', $licence->key));
    $this->get(route('customers.index'))->assertInertia(fn (AssertableInertia $page) => $page->has('customers.data', 1));
    $this->get(route('customers.show', $licence->user))->assertOk();
    $this->get(route('downloads'))->assertOk();
    $this->get(route('releases.index'))->assertInertia(fn (AssertableInertia $page) => $page->has('releases', 1)->missing('releases.0.path'));
    foreach (LicenceStatus::cases() as $status) {
        $this->get(route('licences.index', ['status' => $status->value]))->assertOk();
    }
});

test('an admin uploads and deletes a version, and downloads stay in the history', function () {
    $this->actingAs(User::factory()->admin()->create());
    $upload = fn (string $name, string $platform) => $this->post(route('releases.store'), [
        'app' => 'soft-stationery', 'platform' => $platform, 'version' => '2.2.0', 'file' => UploadedFile::fake()->create($name, 20),
    ]);

    $upload('app.deb', 'windows')->assertSessionHasErrors('file');
    $upload('app.exe', 'windows')->assertSessionHasNoErrors();
    $upload('app.exe', 'windows')->assertSessionHasErrors('version');

    $release = Release::sole();
    $this->get(route('apps.file', $release))->assertOk();
    $this->delete(route('releases.destroy', $release));
    Storage::disk('local')->assertMissing($release->path);
    expect(Download::sole())->version->toBe('2.2.0')->release_id->toBeNull();
});

test('customers see only their own keys', function () {
    $mine = Licence::factory()->create();
    Licence::factory()->create();

    $this->get(route('account'))->assertRedirect(route('login'));
    $this->actingAs($mine->user)->get(route('account'))->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->has('licences', 1)->where('licences.0.key', $mine->key));
});

test('a command publishes an installer that is already on the server', function () {
    $file = sys_get_temp_dir().'/publish-test.deb';
    file_put_contents($file, 'installer');

    $this->artisan('apps:release', ['app' => 'soft-stationery', 'version' => '2.1.0', 'file' => $file])->assertSuccessful();
    $this->artisan('apps:release', ['app' => 'soft-stationery', 'version' => '2.1.0', 'file' => $file])->assertFailed();
    $this->artisan('apps:release', ['app' => 'soft-stationery', 'version' => '2.2.0', 'file' => '/missing.deb'])->assertFailed();
    unlink($file);

    expect(Release::sole()->platform)->toBe(Platform::Linux);
});
