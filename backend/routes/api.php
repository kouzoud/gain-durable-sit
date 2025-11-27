<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController; 
use App\Http\Controllers\FaqController; 
use App\Http\Controllers\TicketController; 
use App\Http\Controllers\CommentController; 
use App\Models\User;

Route::post('login', [AuthController::class,'login']);
Route::post('logout', [AuthController::class,'logout'])->middleware('auth:sanctum');

Route::get('faqs/categories', [FaqController::class, 'categories']);
Route::get('tickets/options', [TicketController::class, 'options']);
Route::apiResource('faqs', FaqController::class)->only(['index','show']);
Route::middleware('auth:sanctum')->group(function(){
    Route::apiResource('tickets',TicketController::class)->only(['store','show','index','update']);
    Route::post('tickets/{ticket}/comments',[CommentController::class,'store']);
    Route::patch('tickets/{ticket}/status', [TicketController::class, 'updateStatus']); 
    
    // admin routes
    Route::middleware('can:admin')->group(function(){
        Route::apiResource('faqs', FaqController::class)->only(['store', 'update', 'destroy']);
        Route::get('users', fn()=>User::all());
    });
});

