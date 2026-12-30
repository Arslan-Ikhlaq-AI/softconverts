<?php

namespace App\Actions\Fortify;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Models\User;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;
use Laravel\Fortify\Contracts\CreatesNewUsers;

/**
 * The public form. Whoever signs up here is a customer, never an admin.
 */
class RegisterCustomer implements CreatesNewUsers
{
    use PasswordValidationRules, ProfileValidationRules;

    /**
     * @param  array<string, string>  $input
     */
    public function create(array $input): User
    {
        if (! RateLimiter::attempt('register:'.request()->ip(), 10, fn () => true, 3600)) {
            throw ValidationException::withMessages(['email' => 'Too many accounts were made from here. Please try again in an hour.']);
        }

        [$rules, $messages, $names] = $this->shopRules();

        $input = Validator::make($input, [
            ...$this->profileRules(),
            ...$rules,
            'password' => $this->passwordRules(customer: true),
        ], [
            ...$messages,
            'email.unique' => 'This email address already has an account. Log in instead.',
        ], $names)->validate();

        return User::create([
            'name' => $input['name'],
            'email' => $input['email'],
            'phone' => $input['phone'],
            'company' => $input['company'] ?? null,
            'password' => $input['password'],
        ]);
    }
}
