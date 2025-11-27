<?php

namespace App\Policies;

use App\Models\Ticket;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class TicketPolicy
{
    /**
     * Allow Admins to bypass all checks.
     */
    public function before(User $user, string $ability): ?bool
    {
        if ($user->isAdmin()) {
            return true;
        }
        return null;
    }

    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Ticket $ticket): bool
    {
        return $user->isAgent() || $ticket->user_id === $user->id || $user->isAdmin();
    }
    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->role === 'user' || $user->isAgent();
    }

    /**
     * Determine whether the user can update the model (e.g., description, title).
     */
    public function update(User $user, Ticket $ticket): bool
    {
        if ($user->isAgent() || $user->isAdmin()) {
            return true;
        }

        return $ticket->user_id === $user->id;
    }

    public function changeStatus(User $user, Ticket $ticket, string $newStatus): bool
    {
        return true;
    }

}
