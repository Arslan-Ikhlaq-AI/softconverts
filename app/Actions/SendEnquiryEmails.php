<?php

namespace App\Actions;

use App\Mail\EnquiryConfirmation;
use App\Mail\EnquiryReceived;
use App\Models\MailSetting;
use App\Models\ProjectEnquiry;
use Carbon\CarbonInterface;
use Illuminate\Support\Facades\Mail;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

class SendEnquiryEmails
{
    /**
     * Tell the team about an enquiry and confirm it to the visitor.
     *
     * An email that already went out is not sent again, so this can be repeated after a failure.
     */
    public function __invoke(ProjectEnquiry $enquiry): void
    {
        $settings = MailSetting::current();

        if (! $settings) {
            return;
        }

        $enquiry->mail_error = null;

        $enquiry->notified_at ??= $this->send($enquiry, $settings->notify_address, new EnquiryReceived($enquiry));
        $enquiry->confirmed_at ??= $this->send($enquiry, $enquiry->email, new EnquiryConfirmation($enquiry));

        $enquiry->save();
    }

    private function send(ProjectEnquiry $enquiry, string $address, EnquiryReceived|EnquiryConfirmation $email): ?CarbonInterface
    {
        try {
            Mail::to($address)->send($email);

            return now();
        } catch (TransportExceptionInterface $exception) {
            report($exception);

            $enquiry->mail_error = $exception->getMessage();

            return null;
        }
    }
}
