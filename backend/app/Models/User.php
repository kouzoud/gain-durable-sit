<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;


class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasApiTokens;

    const ROLE_ADMIN='admin', ROLE_AGENT='agent', ROLE_USER='user';

    protected $fillable=['name','email','password','role'];
    protected $hidden=['password','remember_token'];

    public function tickets(){ return $this->hasMany(Ticket::class); }
    public function comments(){ return $this->hasMany(Comment::class); }
    public function isAdmin(){ return $this->role===self::ROLE_ADMIN; }
    public function isAgent(){ return $this->role===self::ROLE_AGENT; }
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}
