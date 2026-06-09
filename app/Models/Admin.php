<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Carbon\Carbon;

class Admin extends Authenticatable
{
    use HasFactory, Notifiable, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'avatar',
        'email',
		'phone',
        'phone_code',
        'country_code',
        'password',
        'dob',
        'gender',
        'address',
        'city',
        'state',
        'country',
        'pincode',
        'latitude',
        'longitude',
        'timezone',
        'status',
        'is_online',
        'password_reset_token',
        'password_reset_token_expiry',
        'last_login_at',
        'last_login_ip',
        'last_login_user_agent',
        'login_count',
        'email_verified_at',
        'email_verification_token',
        'role'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
        'password_reset_token',
        'email_verification_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password_reset_token_expiry' => 'datetime',
        'last_login_at' => 'datetime',
        'dob' => 'date',
        'status' => 'boolean',
        'gender' => 'integer',
        'is_online'=> 'boolean',
    ];

     protected $appends = ['created_at_formatted'];

   public function getCreatedAtFormattedAttribute()
    {
        return $this->created_at
            ? Carbon::parse($this->created_at)->format('d M Y')
            : null;
    }


}
