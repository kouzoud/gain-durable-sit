<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;
use App\Http\Resources\PaginatedResource;
use App\Enums\FaqCategory;

class FaqController extends Controller
{
    /**
     * Get all available categories with translations
     */
    public function categories()
    {
        return response()->json(FaqCategory::options());
    }


    public function index(Request $req)
    {
        $q = Faq::query();
        
        // Full-text search on question and answer
        if ($req->filled('search')) {
            $s = $req->get('search');
            $q->where(function($qb) use($s) {
                $qb->where('question', 'like', "%{$s}%")
                   ->orWhere('answer', 'like', "%{$s}%");
            });
        }
        
        // Filter by category
        if ($req->filled('category')) {
            $q->where('category', $req->category);
        }
        
        $q->orderBy('created_at', 'desc');
        
        return PaginatedResource::paginate($q, 10);
    }

    /**
     * Display the specified resource (single FAQ).
     */
    public function show(string $id)
    {
        $faq = Faq::findOrFail($id);
        return response()->json($faq);
    }

    /**
     * Store a newly created FAQ (Admin only).
     */
    public function store(Request $request)
    {
        
        $this->authorize('create', Faq::class);
        
        $validatedData = $request->validate([
            'question' => 'required|string|max:255',
            'answer' => 'required|string',
            'category' => 'required|string|max:50',
        ]);

        // Add the authenticated user's ID
        $validatedData['user_id'] = $request->user()->id;

        $faq = Faq::create($validatedData);

        return response()->json($faq, 201);
    }

    /**
     * Update the specified FAQ (Admin only).
     */
    public function update(Request $request, string $id)
    {
        $faq = Faq::findOrFail($id);
        
        $this->authorize('update', $faq);
        
        $validatedData = $request->validate([
            'question' => 'sometimes|required|string|max:255',
            'answer' => 'sometimes|required|string',
            'category' => 'sometimes|required|string|max:50',
        ]);

        $faq->update($validatedData);

        return response()->json($faq);
    }

    /**
     * Remove the specified FAQ (Admin only).
     */
    public function destroy(string $id)
    {
        $faq = Faq::findOrFail($id);
        
        $this->authorize('delete', $faq);
        
        $faq->delete();

        return response()->json(['message' => 'FAQ supprimée avec succès']);
    }
}