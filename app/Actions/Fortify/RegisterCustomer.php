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

        $input = Validator::make($input, [
            ...$this->profileRules(),
            'phone' => ['required', 'string', 'min:7', 'max:40', 'regex:/^[0-9+() \-]+$/'],
            'company' => ['required', 'string', 'max:255'],
            'password' => $this->passwordRules(customer: true),
        ], [
            'phone.regex' => 'Enter a phone number, such as 0300 1234567.',
            'email.unique' => 'This email address already has an account. Log in instead.',
        ], ['company' => 'shop or company name'])->validate();

        return User::create([
            'name' => $input['name'],
            'email' => $input['email'],
            'phone' => $input['phone'],
            'company' => $input['company'],
            'password' => $input['password'],
        ]);
    }
}
