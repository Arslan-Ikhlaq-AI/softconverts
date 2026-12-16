<?php

namespace App\Http\Requests\Admin;

use App\Models\MailSetting;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateMailSettingRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'host' => ['required', 'string', 'max:255', 'regex:/^[a-z0-9.-]+$/i'],
            'port' => ['required', 'integer', 'between:1,65535'],
            'encryption' => ['required', Rule::in(['ssl', 'tls'])],
            'username' => ['required', 'string', 'max:255'],
            'password' => [Rule::requiredIf($this->needsPassword()), 'nullable', 'string', 'max:255'],
            'from_address' => ['required', 'email', 'max:255'],
            'from_name' => ['required', 'string', 'max:120'],
            'notify_address' => ['required', 'email', 'max:255'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'host.regex' => 'Enter only the server name, such as smtp.example.com.',
            'password.required' => 'Enter the password for this server and username.',
        ];
    }

    /**
     * The saved password belongs to one account, so it is never sent to another server.
     */
    private function needsPassword(): bool
    {
        $settings = MailSetting::current();

        return $settings?->host !== $this->input('host')
            || $settings?->username !== $this->input('username');
    }
}
