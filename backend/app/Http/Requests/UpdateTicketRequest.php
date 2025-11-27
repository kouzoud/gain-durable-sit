<?php

namespace App\Http\Requests;

use App\Enums\TicketCategory;
use App\Enums\TicketPriority;
use App\Enums\TicketStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;

class UpdateTicketRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Policy handles authorization
    }

    public function rules(): array
    {
        return [
            'title' => 'sometimes|required|string|max:150',
            'description' => 'sometimes|required|string|min:10',
            'category' => ['sometimes', 'required', new Enum(TicketCategory::class)],
            'priority' => ['sometimes', 'required', new Enum(TicketPriority::class)],
            'status' => ['sometimes', 'required', new Enum(TicketStatus::class)],
        ];
    }
}