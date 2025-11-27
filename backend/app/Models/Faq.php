<?php

namespace App\Models;

use App\Enums\FaqCategory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Faq extends Model
{
    use HasFactory;

    protected $fillable = [
        'question',
        'answer',
        'category',
        'user_id',
    ];

    protected $casts = [
        'category' => FaqCategory::class,
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Scope a query to filter by category
     */
    public function scopeCategory($query, $category)
    {
        $query->where('category', $category);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    // public function getCategoryLabelAttribute(): string
    // {
    //     return $this->category->label();
    // }
}