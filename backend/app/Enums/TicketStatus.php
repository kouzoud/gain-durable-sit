<?php

namespace App\Enums;

enum TicketStatus: string
{
    case OPEN = 'open';
    case RESOLVED = 'resolved';
    case CLOSED = 'closed';

    /**
     * Get the translated label
     */
    public function label(): string
    {
        return match($this) {
            self::OPEN => __('tickets.status.open'),
            self::RESOLVED => __('tickets.status.resolved'),
            self::CLOSED => __('tickets.status.closed'),
        };
    }

    /**
     * Get the color for UI display
     */
    public function color(): string
    {
        return match($this) {
            self::OPEN => 'blue',
            self::RESOLVED => 'green',
            self::CLOSED => 'gray',
        };
    }

    /**
     * Get all statuses with translations
     */
    public static function options(): array
    {
        return array_map(
            fn($case) => [
                'value' => $case->value,
                'label' => $case->label(),
                'color' => $case->color(),
            ],
            self::cases()
        );
    }

    /**
     * Check if transition to another status is allowed
     */
    public function canTransitionTo(self $newStatus, bool $isAgent, bool $isOwner): bool
    {
        return match([$this, $newStatus]) {
            [self::OPEN, self::RESOLVED] => true,
            
            [self::RESOLVED, self::CLOSED] => $isAgent,
            
            [self::CLOSED, self::OPEN] => $isOwner,
            
            [self::RESOLVED, self::OPEN] => $isOwner,
            
            default => $this === $newStatus,
        };
    }
}