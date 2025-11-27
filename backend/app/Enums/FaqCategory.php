<?php

namespace App\Enums;

enum FaqCategory: string
{
    case GENERAL = 'general';
    case TECHNICAL = 'technical';
    case PAYMENT = 'payment';
    case REFUND = 'refund';

    /**
     * Get the translated label
     */
    public function label(): string
    {
        return match($this) {
            self::GENERAL => __('categories.general'),
            self::TECHNICAL => __('categories.technical'),
            self::PAYMENT => __('categories.payment'),
            self::REFUND => __('categories.refund'),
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