<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Requests\LoginRequest;
use Illuminate\Support\Facades\Auth;  

class AuthController extends Controller {
    public function login(LoginRequest $req){
        $credentials = $req->validated();
        if (!Auth::attempt($credentials)) {
            return response()->json(['message'=>'Identifiants invalides'], 401);
        }
        $user = Auth::user();
        // revoke old tokens if desired: $user->tokens()->delete();
        $token = $user->createToken('api-token')->plainTextToken;
        return response()->json(['token'=>$token,'user'=>$user]);
    }

    public function logout(Request $req){
        $req->user()->currentAccessToken()->delete();
        return response()->json(['message'=>'Déconnecté']);
    }
}
