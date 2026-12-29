<?php

namespace App\Enums;

enum Platform: string
{
    case Windows = 'windows';
    case Linux = 'linux';

    public function label(): string
    {
        return match ($this) {
            self::Windows => 'Windows',
            self::Linux => 'Ubuntu Linux',
        };
    }

    /**
     * The installer that this system runs.
     */
    public function extension(): string
    {
        return match ($this) {
            self::Windows => 'exe',
            self::Linux => 'deb',
        };
    }
}
