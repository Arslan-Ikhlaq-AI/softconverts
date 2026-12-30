<?php

namespace App\Concerns;

use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;

trait ProfileValidationRules
{
    /**
     * Get the validation rules used to validate user profiles.
     *
     * @return array<string, array<int, Unique|ValidationRule|array<mixed>|string>>
     */
    protected function profileRules(?int $userId = null): array
    {
        return [
            'name' => $this->nameRules(),
            'email' => $this->emailRules($userId),
        ];
    }

    /**
     * Get the validation rules used to validate user names.
     *
     * @return array<int, Unique|ValidationRule|array<mixed>|string>
     */
    protected function nameRules(): array
    {
        return ['required', 'string', 'max:255'];
    }

    /**
     * Get the validation rules used to validate user emails.
     *
     * @return array<int, Unique|ValidationRule|array<mixed>|string>
     */
    protected function emailRules(?int $userId = null): array
    {
        return [
            'required',
            'string',
            'email',
            'max:255',
            $userId === null
                ? Rule::unique(User::class)
                : Rule::unique(User::class)->ignore($userId),
        ];
    }

    /**
     * What a customer tells about the shop: the rules, the messages and the names of the fields.
     * The shop is optional. The phone number is needed only from who registers with the form.
     *
     * @return array{array<string, list<string>>, array<string, string>, array<string, string>}
     */
    protected function shopRules(bool $phone = true): array
    {
        return [
            [
                'phone' => [$phone ? 'required' : 'nullable', 'string', 'min:7', 'max:40', 'regex:/^[0-9+() \-]+$/'],
                'company' => ['nullable', 'string', 'max:255'],
            ],
            ['phone.regex' => 'Enter a phone number, such as 0300 1234567.'],
            ['company' => 'shop or company name'],
        ];
    }
}
