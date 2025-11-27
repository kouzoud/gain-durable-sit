<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use App\Models\User;
use App\Enums\TicketStatus;
use App\Enums\TicketPriority;
use App\Enums\TicketCategory;
use App\Http\Requests\StoreTicketRequest;
use App\Http\Requests\UpdateTicketRequest;
use App\Http\Resources\PaginatedResource;
use App\Http\Resources\TicketResource;
use Illuminate\Support\Facades\Gate;
use Illuminate\Http\Request;
use Illuminate\Auth\Access\AuthorizationException;

class TicketController extends Controller
{
    /**
     * Get enum options for dropdowns
     */
    public function options()
    {
        return response()->json([
            'statuses' => TicketStatus::options(),
            'priorities' => TicketPriority::options(),
            'categories' => TicketCategory::options(),
        ]);
    }

public function index(Request $request)
{
    $user = $request->user();
    $query = Ticket::query()->with('user'); // Remove 'category' from with()

    if (!$user->isAgent() && !$user->isAdmin()) {
        $query->where('user_id', $user->id);
    }

    // Filters
    if ($request->has('status') && $request->input('status')) {
        try {
            $query->status(TicketStatus::from($request->input('status')));
        } catch (\ValueError $e) {
            Log::warning('Invalid status value: ' . $request->input('status'));
        }
    }

    if ($request->has('priority') && $request->input('priority')) {
        try {
            $query->priority(TicketPriority::from($request->input('priority')));
        } catch (\ValueError $e) {
            Log::warning('Invalid priority value: ' . $request->input('priority'));
        }
    }

    if ($request->has('category') && $request->input('category')) {
        try {
            $query->category(TicketCategory::from($request->input('category')));
        } catch (\ValueError $e) {
            Log::warning('Invalid category value: ' . $request->input('category'));
        }
    }

    if ($request->has('search') && $request->input('search')) {
        $query->where(function ($q) use ($request) {
            $q->where('title', 'like', '%' . $request->input('search') . '%')
              ->orWhere('description', 'like', '%' . $request->input('search') . '%');
        });
    }

    $query->orderByPriority();
    return PaginatedResource::paginate($query, 10, TicketResource::class);
}
    /**
     * Store a newly created ticket
     */
    public function store(StoreTicketRequest $request)
    {
        Gate::authorize('create', Ticket::class);

        $ticket = Ticket::create([
            'user_id' => $request->user()->id,
            'title' => $request->title,
            'description' => $request->description,
            'category' => $request->category,
            'priority' => $request->priority,
            'status' => TicketStatus::OPEN->value, 
        ]);

        return (new TicketResource($ticket->load('user')))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Display the specified ticket
     */
    public function show(Request $request, Ticket $ticket)
    {
        Gate::authorize('view', $ticket);
        return new TicketResource($ticket->load(['user', 'comments', 'comments.user']));
    }

    /**
     * Update the specified ticket
     */
    public function update(UpdateTicketRequest $request, Ticket $ticket)
    {
        $user = $request->user();

        Gate::authorize('update', $ticket);

        $newStatus = $request->input('status');

        // If status is being changed, validate the transition
        if ($newStatus && $newStatus !== $ticket->status->value) {
            $this->validateStatusTransition($ticket, $newStatus, $user);
        }

        // Update ticket fields
        $ticket->update($request->only(['title', 'description', 'category', 'priority', 'status']));

        return new TicketResource($ticket->load('user'));
    }

    /**
     * Validate status transition
     */
    protected function validateStatusTransition(Ticket $ticket, string $newStatus, User $user): void
    {
        Gate::authorize('changeStatus', $ticket, $newStatus);

        $newStatusEnum = TicketStatus::from($newStatus);
        $isAgent = $user->isAgent() || $user->isAdmin();
        $isOwner = $ticket->user_id === $user->id;

        if (!$ticket->status->canTransitionTo($newStatusEnum, $isAgent, $isOwner)) {
            throw new AuthorizationException(
                "Transition de '{$ticket->status->label()}' vers '{$newStatusEnum->label()}' non autorisée."
            );
        }
    }
}