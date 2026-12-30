<?php

namespace App\Enums;

/**
 * Worked out from the dates of a licence, never stored.
 */
enum LicenceStatus: string
{
    /** A trial key that no computer has used yet */
    case Unused = 'unused';
    case Trial = 'trial';
    case Active = 'active';
    case Expired = 'expired';
    case Blocked = 'blocked';
}
