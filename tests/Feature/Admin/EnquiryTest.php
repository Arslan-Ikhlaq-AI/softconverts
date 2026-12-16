<?php

use App\Enums\EnquiryStatus;
use App\Mail\EnquiryAnswer;
use App\Mail\EnquiryConfirmation;
use App\Mail\EnquiryReceived;
use App\Models\MailSetting;
use App\Models\ProjectEnquiry;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia;
use Symfony\Component\Mailer\Exception\TransportException;

beforeEach(function () {
    Mail::fake();
    $this->actingAs(User::factory()->admin()->create());
});

test('enquiries can be filtered by status and searched', function () {
    ProjectEnquiry::factory()->create(['name' => 'Sara Malik']);
    ProjectEnquiry::factory()->create(['name' => 'Omar Khan']);
    ProjectEnquiry::factory()->create(['name' => 'Sara Closed', 'status' => EnquiryStatus::Closed]);

    $this->get(route('enquiries.index', ['status' => 'new', 'search' => 'sara']))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('enquiries/index')
            ->has('enquiries.data', 1)
            ->where('enquiries.data.0.name', 'Sara Malik')
            ->where('counts', ['closed' => 1, 'new' => 2])
            ->where('newEnquiries', 2));
});

test('opening a new enquiry marks it as open', function () {
    $enquiry = ProjectEnquiry::factory()->create();

    $this->get(route('enquiries.show', $enquiry))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('enquiries/show')
            ->where('enquiry.status', 'open')
            ->where('newEnquiries', 0));
});

test('opening a closed enquiry does not reopen it', function () {
    $enquiry = ProjectEnquiry::factory()->create(['status' => EnquiryStatus::Closed]);

    $this->get(route('enquiries.show', $enquiry));

    expect($enquiry->refresh()->status)->toBe(EnquiryStatus::Closed);
});

test('the status can be changed', function () {
    $enquiry = ProjectEnquiry::factory()->create();

    $this->patch(route('enquiries.update', $enquiry), ['status' => 'closed'])->assertSessionHasNoErrors();
    expect($enquiry->refresh()->status)->toBe(EnquiryStatus::Closed);

    $this->patch(route('enquiries.update', $enquiry), ['status' => 'lost'])->assertSessionHasErrors('status');
});

test('a reply is emailed to the visitor and kept', function () {
    MailSetting::factory()->create();
    $enquiry = ProjectEnquiry::factory()->create();

    $this->post(route('enquiries.replies.store', $enquiry), ['body' => 'Shall we talk on Monday?'])
        ->assertSessionHasNoErrors();

    Mail::assertSent(EnquiryAnswer::class, fn (EnquiryAnswer $mail) => $mail->hasTo($enquiry->email)
        && str_contains($mail->render(), 'Shall we talk on Monday?'));
    expect($enquiry->refresh()->status)->toBe(EnquiryStatus::Replied)
        ->and($enquiry->replies()->sole()->body)->toBe('Shall we talk on Monday?');
});

test('a reply that cannot be sent is not kept', function (bool $configured) {
    if ($configured) {
        MailSetting::factory()->create();
        Mail::shouldReceive('to->send')->andThrow(new TransportException('Connection refused'));
    }

    $enquiry = ProjectEnquiry::factory()->create();

    $this->post(route('enquiries.replies.store', $enquiry), ['body' => 'Shall we talk on Monday?'])
        ->assertSessionHasErrors('body');

    expect($enquiry->replies()->exists())->toBeFalse()
        ->and($enquiry->refresh()->status)->toBe(EnquiryStatus::New);
})->with(['no settings' => false, 'mail server down' => true]);

test('only the emails that are missing are sent again', function () {
    MailSetting::factory()->create();
    $enquiry = ProjectEnquiry::factory()->create();
    $enquiry->forceFill(['notified_at' => now(), 'mail_error' => 'Connection refused'])->save();

    $this->post(route('enquiries.emails.store', $enquiry));

    Mail::assertNotSent(EnquiryReceived::class);
    Mail::assertSent(EnquiryConfirmation::class, 1);
    expect($enquiry->refresh())->confirmed_at->not->toBeNull()->mail_error->toBeNull();
});

test('an enquiry can be deleted', function () {
    $enquiry = ProjectEnquiry::factory()->create();

    $this->delete(route('enquiries.destroy', $enquiry))->assertRedirect(route('enquiries.index'));

    $this->assertModelMissing($enquiry);
});
