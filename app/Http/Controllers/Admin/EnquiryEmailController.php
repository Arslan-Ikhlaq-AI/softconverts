<?php

namespace App\Http\Controllers\Admin;

use App\Actions\SendEnquiryEmails;
use App\Http\Controllers\Controller;
use App\Models\ProjectEnquiry;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class EnquiryEmailController extends Controller
{
    /**
     * Send the notification and the confirmation that have not gone out yet.
     */
    public function store(ProjectEnquiry $enquiry, SendEnquiryEmails $sendEmails): RedirectResponse
    {
        $sendEmails($enquiry);

        Inertia::flash('toast', $enquiry->notified_at && $enquiry->confirmed_at
            ? ['type' => 'success', 'message' => 'Emails sent.']
            : ['type' => 'error', 'message' => 'The emails were not sent. Check the email settings.']);

        return back();
    }
}
