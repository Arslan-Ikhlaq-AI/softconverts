<?php

namespace App\Mail;

use App\Models\ProjectEnquiry;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/**
 * Tells the team about a new enquiry. Replying to it writes to the visitor.
 */
class EnquiryReceived extends Mailable
{
    public function __construct(public ProjectEnquiry $enquiry) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            replyTo: [new Address($this->enquiry->email, $this->enquiry->name)],
            subject: "New enquiry from {$this->enquiry->name}",
        );
    }

    public function content(): Content
    {
        return new Content(view: 'mail.enquiry-received', text: 'mail.enquiry-received-text');
    }
}
