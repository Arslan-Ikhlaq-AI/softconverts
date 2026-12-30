<?php

namespace App\Console\Commands;

use App\Concerns\PasswordValidationRules;
use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Validator;

use function Laravel\Prompts\password;

#[Signature('admin:password {email : The address this person signs in with}')]
#[Description('Give an admin panel account a new password')]
class ChangeAdminPassword extends Command
{
    use PasswordValidationRules;

    public function handle(): int
    {
        $user = User::where('is_admin', true)->firstWhere('email', $this->argument('email'));

        if (! $user) {
            $this->components->error('There is no admin account with that address.');

            return self::FAILURE;
        }

        $validator = Validator::make([
            'password' => password('New password', required: true),
            'password_confirmation' => password('New password again', required: true),
        ], [
            'password' => [...$this->passwordRules(), 'not_in:password'],
        ], ['password.not_in' => 'Choose a password that is harder to guess.']);

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) {
                $this->components->error($error);
            }

            return self::FAILURE;
        }

        $user->update(['password' => $validator->validated()['password']]);

        $this->components->info("{$user->email} has a new password.");

        return self::SUCCESS;
    }
}
