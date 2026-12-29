<?php

namespace Database\Factories;

use App\Enums\Platform;
use App\Models\Release;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Release>
 */
class ReleaseFactory extends Factory
{
    public function definition(): array
    {
        return [
            'app' => 'soft-stationery', 'platform' => Platform::Windows, 'version' => '2.2.0', 'path' => 'releases/test.exe',
            'file_name' => 'soft-stationery-2.2.0.exe', 'size' => 9, 'sha256' => str_repeat('a', 64),
        ];
    }
}
