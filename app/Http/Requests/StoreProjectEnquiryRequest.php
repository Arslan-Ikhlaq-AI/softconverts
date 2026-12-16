<?php

namespace App\Http\Requests;

use App\Enums\EnquiryService;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreProjectEnquiryRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            // The name is repeated in the confirmation email, so it cannot carry a link.
            'name' => ['required', 'string', 'max:120', 'not_regex:~[/<>]|www\.~i'],
            'email' => ['required', 'email', 'max:255'],
            'service' => ['required', Rule::enum(EnquiryService::class)],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ['name.not_regex' => 'Enter your name without links or symbols.'];
    }

    /**
     * A person cannot see this field, so only a bot fills it in.
     */
    public function isFromBot(): bool
    {
        return $this->filled('leave_blank');
    }
}
