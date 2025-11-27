<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PaginatedResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     */
    public function toArray($request): array
    {
        return parent::toArray($request);
    }

    /**
     * Static helper to paginate and return data with proper resource transformation
     */
    public static function paginate($query, $perPage = 10, $resourceClass = null)
    {
        $paginated = $query->paginate($perPage);
        
        // If a specific resource class is provided, use it; otherwise use the items as-is
        $items = $resourceClass 
            ? $resourceClass::collection($paginated->getCollection())
            : $paginated->items();
        
        return response()->json([
            'data' => $items,
            'meta' => [
                'current_page' => $paginated->currentPage(),
                'last_page' => $paginated->lastPage(),
                'per_page' => $paginated->perPage(),
                'total' => $paginated->total(),
                'from' => $paginated->firstItem(),
                'to' => $paginated->lastItem(),
                'has_more' => $paginated->hasMorePages(), // Useful for infinite scroll
            ],
            'links' => [
                'first' => $paginated->url(1),
                'last' => $paginated->url($paginated->lastPage()),
                'prev' => $paginated->previousPageUrl(),
                'next' => $paginated->nextPageUrl(),
            ],
        ]);
    }
}