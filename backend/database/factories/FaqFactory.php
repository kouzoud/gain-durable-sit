<?php

namespace Database\Factories;

use App\Models\Faq;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Enums\FaqCategory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Faq>
 */
class FaqFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Faq::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Define common categories for your FAQs
        $categories = ['Général', 'Technique', 'Paiement', 'Remboursement'];

        return [
            // Generate a short, sentence-like question
            'question' => $this->faker->unique()->sentence(rand(5, 8)) . '?',
            
            // Generate a longer paragraph for the answer
            'answer' => $this->faker->text(300), 
            
            'category' => $this->faker->randomElement(FaqCategory::cases())->value,
            
            // Timestamps are handled automatically by the model
        ];
    }

    /**
     * Indicate that the FAQ belongs to the 'Account' category.
     *
     * @return \Illuminate\Database\Eloquent\Factories\Factory
     */
    public function account(): Factory
    {
        return $this->state(fn (array $attributes) => [
            'category' => 'Account',
        ]);
    }

    /**
     * Indicate that the FAQ belongs to the 'Payment' category.
     *
     * @return \Illuminate\Database\Eloquent\Factories\Factory
     */
    public function payment(): Factory
    {
        return $this->state(fn (array $attributes) => [
            'category' => 'Payment',
        ]);
    }
}