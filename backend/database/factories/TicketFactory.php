<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Enums\TicketCategory;
use App\Enums\TicketPriority;
use App\Enums\TicketStatus;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Ticket>
 */
class TicketFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = ['compte', 'paiement', 'technique', 'facturation', 'autre'];
        $priorities = ['low', 'medium', 'high'];
        $statuses = ['open', 'resolved', 'closed'];

        return [
            'title' => $this->faker->sentence(rand(3, 7)),
            'description' => $this->faker->text(300),
            'category' => $this->faker->randomElement(TicketCategory::cases())->value,
            'priority' => $this->faker->randomElement(TicketPriority::cases())->value,
            'status' => $this->faker->randomElement(TicketStatus::cases())->value,
            'user_id' => User::factory(),
        ];
    }
}
