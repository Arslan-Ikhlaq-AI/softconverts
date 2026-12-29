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
            'app' => 'stationerydesk', 'platform' => Platform::Windows, 'version' => '2.1.0', 'path' => 'releases/test.exe',
            'file_name' => 'stationerydesk-2.1.0.exe', 'size' => 9, 'sha256' => str_repeat('a', 64),
        ];
    }
}
