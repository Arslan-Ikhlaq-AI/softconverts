<?php

use App\Enums\EnquiryStatus;
use App\Models\ProjectEnquiry;
use App\Models\User;
use Inertia\Testing\AssertableInertia;

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('an admin sees how many enquiries are waiting', function () {
    ProjectEnquiry::factory()->count(2)->create(['service' => 'seo']);
    ProjectEnquiry::factory()->create(['service' => 'marketing', 'status' => EnquiryStatus::Open]);
    ProjectEnquiry::factory()->create(['service' => 'seo', 'created_at' => now()->subDays(45)])
        ->forceFill(['mail_error' => 'Connection refused'])->save();

    $this->actingAs(User::factory()->admin()->create())
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('dashboard')
            ->where('stats', ['new' => 3, 'open' => 1, 'last30Days' => 3, 'previous30Days' => 1, 'total' => 4])
            ->where('services.0', ['label' => 'SEO', 'total' => 3])
            ->has('recent', 4)
            ->where('failedEmails', 1)
            ->where('email', null));
});
