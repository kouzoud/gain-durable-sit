<?php

namespace App\Enums;

enum TicketCategory: string
{
    case ACCOUNT = 'account';
    case PAYMENT = 'payment';
    case TECHNICAL = 'technical';
    case BILLING = 'billing';
    case OTHER = 'other';

    /**
     * Get the translated label
     */
    public function label(): string
    {
        return match($this) {
            self::ACCOUNT => __('tickets.category.account'),
            self::PAYMENT => __('tickets.category.payment'),
            self::TECHNICAL => __('tickets.category.technical'),
            self::BILLING => __('tickets.category.billing'),
            self::OTHER => __('tickets.category.other'),
        };
    }

    /**
     * Get all categories with translations
     */
    public static function options(): array
    {
        return array_map(
            fn($case) => [
                'value' => $case->value,
                'label' => $case->label(),
            ],
            self::cases()
        );
    }
}