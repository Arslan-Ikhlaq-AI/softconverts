<?php

use App\Enums\EnquiryService;
use App\Enums\EnquiryStatus;
use App\Mail\EnquiryConfirmation;
use App\Mail\EnquiryReceived;
use App\Models\MailSetting;
use App\Models\ProjectEnquiry;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia;
use Symfony\Component\Mailer\Exception\TransportException;

/**
 * @param  array<string, string>  $changes
 * @return array<string, string>
 */
function enquiry(array $changes = []): array
{
    return [
        'name' => 'Sara Malik',
        'email' => 'sara@example.com',
        'service' => 'development',
        'message' => 'We need a booking system for our clinic.',
        ...$changes,
    ];
}

test('a visitor can send a project enquiry', function () {
    $this->from(route('home'))
        ->post(route('project-enquiries.store'), enquiry())
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('home'));

    expect(ProjectEnquiry::sole())
        ->email->toBe('sara@example.com')
        ->service->toBe(EnquiryService::Development)
        ->status->toBe(EnquiryStatus::New);
});

test('an incomplete enquiry is rejected', function () {
    $this->post(route('project-enquiries.store'), ['email' => 'not-an-email', 'service' => 'plumbing'])
        ->assertSessionHasErrors(['name', 'email', 'service', 'message']);

    expect(ProjectEnquiry::count())->toBe(0);
});

test('the team is notified and the visitor gets a confirmation', function () {
    Mail::fake();
    MailSetting::factory()->create(['notify_address' => 'team@example.com']);

    $this->post(route('project-enquiries.store'), enquiry(['message' => 'Our <b>clinic</b> needs a booking system.']));

    Mail::assertSent(EnquiryReceived::class, fn (EnquiryReceived $mail) => $mail->hasTo('team@example.com')
        && $mail->hasReplyTo('sara@example.com')
        && str_contains($mail->render(), 'Our &lt;b&gt;clinic&lt;/b&gt; needs'));
    Mail::assertSent(EnquiryConfirmation::class, fn (EnquiryConfirmation $mail) => $mail->hasTo('sara@example.com')
        && ! str_contains($mail->render(), 'clinic'));
    expect(ProjectEnquiry::sole())->notified_at->not->toBeNull()->confirmed_at->not->toBeNull();
});

test('an enquiry is kept when the mail server is down', function () {
    MailSetting::factory()->create();
    Mail::shouldReceive('to->send')->andThrow(new TransportException('Connection refused'));

    $this->post(route('project-enquiries.store'), enquiry())->assertSessionHasNoErrors();

    expect(ProjectEnquiry::sole())
        ->notified_at->toBeNull()
        ->confirmed_at->toBeNull()
        ->mail_error->toBe('Connection refused');
});

test('an enquiry is kept before email is set up', function () {
    Mail::fake();

    $this->post(route('project-enquiries.store'), enquiry())->assertSessionHasNoErrors();

    Mail::assertNothingSent();
    expect(ProjectEnquiry::sole()->mail_error)->toBeNull();
});

test('a message from a bot is ignored', function () {
    $this->post(route('project-enquiries.store'), enquiry(['leave_blank' => 'https://spam.example']));

    expect(ProjectEnquiry::count())->toBe(0);
});

test('a name cannot carry a link into the confirmation email', function (string $name) {
    $this->post(route('project-enquiries.store'), enquiry(['name' => $name]))->assertSessionHasErrors('name');
})->with(['Win at https://spam.example', 'Visit www.spam.example']);

test('one address cannot be flooded with confirmations', function () {
    foreach (range(1, 6) as $visitor) {
        $response = $this->withServerVariables(['REMOTE_ADDR' => "10.0.0.{$visitor}"])
            ->post(route('project-enquiries.store'), enquiry());
    }

    $response->assertSessionHasErrors('message');
    expect(ProjectEnquiry::count())->toBe(5);
});

test('every case study page opens', function (string $slug) {
    $this->get(route('work.show', $slug))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->component('site/case-study')->where('slug', $slug));
})->with(['estatecamp', 'abbasi-poultry', 'sds-real-estate', 'medz-solutions']);

test('an unknown case study is not found', function () {
    $this->get('/work/unknown')->assertNotFound();
});
