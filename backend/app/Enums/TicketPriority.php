<?php

namespace App\Enums;

enum TicketPriority: string
{
    case LOW = 'low';
    case MEDIUM = 'medium';
    case HIGH = 'high';

    /**
     * Get the translated label
     */
    public function label(): string
    {
        return match($this) {
            self::LOW => __('tickets.priority.low'),
            self::MEDIUM => __('tickets.priority.medium'),
            self::HIGH => __('tickets.priority.high'),
        };
    }

    /**
     * Get the color for UI display
     */
    public function color(): string
    {
        return match($this) {
            self::LOW => 'green',
            self::MEDIUM => 'yellow',
            self::HIGH => 'red',
        };
    }

    /**
     * Get numeric weight for sorting
     */
    public function weight(): int
    {
        return match($this) {
            self::LOW => 1,
            self::MEDIUM => 2,
            self::HIGH => 3,
        };
    }

    /**
     * Get all priorities with translations
     */
    public static function options(): array
    {
        return array_map(
            fn($case) => [
                'value' => $case->value,
                'label' => $case->label(),
                'color' => $case->color(),
                'weight' => $case->weight(),
            ],
            self::cases()
        );
    }
}