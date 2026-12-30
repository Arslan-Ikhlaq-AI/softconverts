<?php

namespace App\Mail;

use App\Models\Licence;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/**
 * Tells a customer that the full licence works, with the key.
 */
class LicenceReady extends Mailable
{
    public function __construct(public Licence $licence) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: "Your {$this->licence->app_name} licence is ready");
    }

    public function content(): Content
    {
        return new Content(view: 'mail.licence-ready', text: 'mail.licence-ready-text');
    }
}
