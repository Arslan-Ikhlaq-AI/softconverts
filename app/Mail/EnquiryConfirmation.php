<?php

namespace App\Mail;

use App\Models\ProjectEnquiry;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Mail\Mailables\Headers;

/**
 * Tells the visitor that their enquiry arrived.
 *
 * Anyone can type someone else's address into the form, so this must not repeat the message:
 * that would let strangers send their own text from our address.
 */
class EnquiryConfirmation extends Mailable
{
    public function __construct(public ProjectEnquiry $enquiry) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'We received your message');
    }

    public function headers(): Headers
    {
        return new Headers(text: ['Auto-Submitted' => 'auto-replied']);
    }

    public function content(): Content
    {
        return new Content(view: 'mail.enquiry-confirmation', text: 'mail.enquiry-confirmation-text');
    }
}
