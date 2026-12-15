<?php

namespace App\Mail;

use App\Models\ProjectEnquiry;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/**
 * A reply that someone on the team wrote in the admin panel.
 */
class EnquiryAnswer extends Mailable
{
    public function __construct(public ProjectEnquiry $enquiry, public string $body) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'Re: Your message to '.config('app.name'));
    }

    public function content(): Content
    {
        return new Content(view: 'mail.enquiry-answer', text: 'mail.enquiry-answer-text');
    }
}
