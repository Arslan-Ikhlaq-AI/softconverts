<?php

namespace Database\Factories;

use App\Enums\EnquiryService;
use App\Models\ProjectEnquiry;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ProjectEnquiry>
 */
class ProjectEnquiryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'service' => fake()->randomElement(EnquiryService::cases()),
            'message' => fake()->paragraph(),
        ];
    }
}
