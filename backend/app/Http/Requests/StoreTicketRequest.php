<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;
use App\Enums\TicketCategory;
use App\Enums\TicketPriority;
use Illuminate\Validation\Rule;

class StoreTicketRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    public function rules(){
        return [
          'title' => 'required|string|max:150',
          'description' => 'required|string|min:10',
          'category' => ['required', new Enum(TicketCategory::class)],
          'priority' => ['required', new Enum(TicketPriority::class)],
          ];
      }

      public function messages(): array
      {
          return [
              'title.required' => 'Le titre du ticket est **obligatoire**.',
              'title.max' => 'Le titre ne doit pas dépasser 150 caractères.',
              'description.required' => 'La description est **obligatoire**.',
              'description.min' => 'La description doit contenir au moins 10 caractères.',
              'category.required' => 'La catégorie du ticket est **obligatoire**.',
              'priority.required' => 'La priorité est **obligatoire**.',
          ];
      }
  
      
}
