<?php

namespace App\Concerns;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rules\Password;

trait PasswordValidationRules
{
    /**
     * A customer only reaches their own keys, so that password may be simpler than an admin's.
     *
     * Get the validation rules used to validate passwords.
     *
     * @return array<int, Password|ValidationRule|array<mixed>|string>
     */
    protected function passwordRules(bool $customer = false, bool $confirmed = true): array
    {
        return ['required', 'string', $customer ? Password::min(8)->letters()->numbers() : Password::default(), ...($confirmed ? ['confirmed'] : [])];
    }

    /**
     * Get the validation rules used to validate the current password.
     *
     * @return array<int, Password|ValidationRule|array<mixed>|string>
     */
    protected function currentPasswordRules(): array
    {
        return ['required', 'string', 'current_password'];
    }
}
