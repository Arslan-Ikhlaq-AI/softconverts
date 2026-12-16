<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

/**
 * Run by deploy.sh, so that a starter password never stays in use on the live server.
 */
#[Signature('admin:check')]
#[Description('Find admin panel accounts that still use the password "password"')]
class CheckAdmins extends Command
{
    public function handle(): int
    {
        $weak = User::where('is_admin', true)->get()
            ->filter(fn (User $user): bool => Hash::check('password', $user->password));

        foreach ($weak as $user) {
            $this->components->error("{$user->email} still uses the password \"password\". Run: php artisan admin:password {$user->email}");
        }

        return $weak->isEmpty() ? self::SUCCESS : self::FAILURE;
    }
}
