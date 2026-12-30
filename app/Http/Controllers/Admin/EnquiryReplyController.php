<?php

namespace App\Http\Controllers\Admin;

use App\Enums\EnquiryStatus;
use App\Http\Controllers\Controller;
use App\Mail\EnquiryAnswer;
use App\Models\MailSetting;
use App\Models\ProjectEnquiry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

class EnquiryReplyController extends Controller
{
    /**
     * Email a reply to the visitor, and keep it with the enquiry.
     */
    public function store(Request $request, ProjectEnquiry $enquiry): RedirectResponse
    {
        $body = $request->validate(['body' => ['required', 'string', 'max:10000']])['body'];

        if (! MailSetting::query()->exists()) {
            throw ValidationException::withMessages(['body' => 'Add your email settings before you send a reply.']);
        }

        try {
            Mail::to($enquiry->email)->send(new EnquiryAnswer($enquiry, $body));
        } catch (TransportExceptionInterface $exception) {
            report($exception);

            throw ValidationException::withMessages([
                'body' => "The reply was not sent. The mail server said: {$exception->getMessage()}",
            ]);
        }

        $enquiry->replies()->create(['body' => $body, 'user_id' => $request->user()->id]);
        $enquiry->update(['status' => EnquiryStatus::Replied]);

        Inertia::flash('toast', ['type' => 'success', 'message' => "Reply sent to {$enquiry->email}."]);

        return back();
    }
}
