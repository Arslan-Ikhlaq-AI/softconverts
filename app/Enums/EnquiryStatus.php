<?php

namespace App\Enums;

enum EnquiryStatus: string
{
    /** Nobody has opened it yet. */
    case New = 'new';
    case Open = 'open';
    case Replied = 'replied';
    case Closed = 'closed';
}
