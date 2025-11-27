<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TicketResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            
            'category' => $this->category->value,
            'priority' => $this->priority->value,
            'status' => $this->status->value,
            
            'category_label' => $this->category_label,
            'priority_label' => $this->priority_label,
            'status_label' => $this->status_label,
            
            'priority_color' => $this->priority->color(),
            'priority_weight' => $this->priority->weight(),
            'status_color' => $this->status->color(),
            
            'user_id' => $this->user_id,
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at->format('Y-m-d H:i:s'),

            'user' => new UserResource($this->whenLoaded('user')),
            'comments' => CommentResource::collection($this->whenLoaded('comments')),
            'comments_count' => $this->when(
                $this->relationLoaded('comments'),
                fn() => $this->comments->count()
            ),
        ];
    }
}