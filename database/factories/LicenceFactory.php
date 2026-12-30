<?php

namespace Database\Factories;

use App\Enums\LicenceKind;
use App\Models\Licence;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Licence>
 */
class LicenceFactory extends Factory
{
    public function definition(): array
    {
        return ['user_id' => User::factory(), 'app' => 'soft-stationery', 'kind' => LicenceKind::Trial, 'trial_days' => 7];
    }

    public function full(): static
    {
        return $this->state(['kind' => LicenceKind::Full, 'trial_days' => null]);
    }
}
