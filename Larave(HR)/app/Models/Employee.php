<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Employee extends Authenticatable
{
       use HasApiTokens;

    protected $fillable = [
        'employee_id',
        'name',
        'email',
        'gender',
        'designation',
        'salary',
        'role',
        'date',
        'marital_status',
        'department',
        'password',
        'image',
        'department_id'
    ];

    protected $hidden = [
        'password',
        'remember_token'
    ];
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
    public function department()
    {
        return $this->belongsTo(Department::class);
    }
   
}
