<?php

namespace App\Console\Commands;

use App\Actions\Fortify\CreateNewUser;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Validation\ValidationException;

use function Laravel\Prompts\password;
use function Laravel\Prompts\text;

#[Signature('admin:create')]
#[Description('Create an account that can sign in to the admin panel')]
class CreateAdmin extends Command
{
    public function handle(CreateNewUser $createUser): int
    {
        $name = text('Name', required: true);
        $email = text('Email address', required: true);
        $password = password('Password', required: true);
        $confirmation = password('Password again', required: true);

        try {
            $user = $createUser->create([
                'name' => $name,
                'email' => $email,
                'password' => $password,
                'password_confirmation' => $confirmation,
            ]);
        } catch (ValidationException $exception) {
            foreach ($exception->validator->errors()->all() as $error) {
                $this->components->error($error);
            }

            return self::FAILURE;
        }

        $user->forceFill(['is_admin' => true, 'email_verified_at' => now()])->save();

        $this->components->info("{$user->email} can now sign in at ".route('login'));

        return self::SUCCESS;
    }
}
