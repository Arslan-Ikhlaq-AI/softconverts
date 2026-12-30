<?php

namespace Database\Factories;

use App\Models\MailSetting;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MailSetting>
 */
class MailSettingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'host' => 'smtp.example.com',
            'port' => 465,
            'encryption' => 'ssl',
            'username' => 'contact@example.com',
            'password' => 'smtp-secret',
            'from_address' => 'contact@example.com',
            'from_name' => 'SoftConverts',
            'notify_address' => 'team@example.com',
        ];
    }
}
