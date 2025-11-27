<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Comment;
use App\Models\Faq;
use App\Models\Ticket;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // --- 1. Create Core Users ---
        $admin = User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => Hash::make('Admin123!'),
            'role' => 'admin',
        ]);

        $agent = User::factory()->create([
            'name' => 'Agent User',
            'email' => 'agent@example.com',
            'password' => Hash::make('Agent123!'),
            'role' => 'agent',
        ]);

        $regularUser = User::factory()->create([
            'name' => 'Regular User',
            'email' => 'user@example.com',
            'password' => Hash::make('User123!'),
            'role' => 'user',
        ]);

        // Create 5 more random users
        $otherUsers = User::factory(5)->create(['role' => 'user']);
        $allUsers = collect([$admin, $agent, $regularUser])->merge($otherUsers);


        // --- 2. Seed FAQs ---
        Faq::factory(25)->create([
            'user_id' => $admin->id,
        ]);


        // --- 3. Seed Tickets with Comments ---
        $usersForTickets = $allUsers->pluck('id')->all();

        Ticket::factory()->count(35)->create([
            // Assign tickets to a random user (excluding admin/agent for 'user' actions)
            'user_id' => fn () => fake()->randomElement($usersForTickets),
        ])->each(function (Ticket $ticket) use ($agent) {
            // Assign 1 to 5 comments per ticket
            Comment::factory(rand(1, 5))->create([
                'ticket_id' => $ticket->id,
                // Commenter can be the ticket owner, the agent, or the admin
                'user_id' => $ticket->user_id,
            ]);
            // Add a comment from the agent or admin on some tickets for variety
            if (rand(0, 1)) {
                 Comment::factory()->create([
                    'ticket_id' => $ticket->id,
                    'user_id' => $agent->id, // Agent response
                    'content' => 'Bonjour, je prends en charge votre demande. Une solution est en cours de déploiement.',
                ]);
            }
        });
    }
}
