<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;
class User extends Authenticatable
{
    use HasFactory, Notifiable, SoftDeletes;

    // -------------------------------------------------------
    // Roles
    // -------------------------------------------------------
    const ROLE_ADMIN = 1;
    const ROLE_SUB_ADMIN = 2;
    const ROLE_DOCTOR = 3;

    // -------------------------------------------------------
    // Gender
    // -------------------------------------------------------
    const GENDER_MALE = 1;
    const GENDER_FEMALE = 2;
    const GENDER_OTHER = 3;

    // -------------------------------------------------------
    // Fillable
    // -------------------------------------------------------
    protected $fillable = [
        'name',
        'practice_name',
        'email',
        'avatar',
        'country_code',
        'phone_code',
        'phone',
        'password',
        'gender',
        'role',
        'address',
        'city',
        'state',
        'country',
        'pincode',
        'fcm_token',
        'latitude',
        'longitude',
        'how_did_you_find_us',
        'timezone',
        'status',
        'is_online',
        'password_reset_token',
        'password_reset_token_expiry',
        'email_verified_at',
        'email_verification_token',
        'clinical_speciality_id',
        'salutations_id',
    ];

    // -------------------------------------------------------
    // Hidden
    // -------------------------------------------------------
    protected $hidden = [
        'password',
        'remember_token',
        'password_reset_token',
        'email_verification_token',
    ];

    // -------------------------------------------------------
    // Casts
    // -------------------------------------------------------
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password_reset_token_expiry' => 'datetime',
        'status' => 'boolean',
        'is_online' => 'boolean',
        'gender' => 'integer',
        'role' => 'integer',
        'clinical_speciality_id' => 'integer',
        'salutations_id' => 'integer',
        'password' => 'hashed',
    ];
    protected $appends = ['created_at_formatted', 'full_name', 'full_phone'];
    // -------------------------------------------------------
    // Relationships
    // -------------------------------------------------------
    public function clinicalSpeciality()
    {
        return $this->belongsTo(ClinicalSpeciality::class, 'clinical_speciality_id');
    }

    public function salutation()
    {
        return $this->belongsTo(Salutation::class, 'salutations_id');
    }

    // -------------------------------------------------------
    // Role Helpers
    // -------------------------------------------------------
    public function isAdmin(): bool
    {
        return $this->role === self::ROLE_ADMIN;
    }

    public function isSubAdmin(): bool
    {
        return $this->role === self::ROLE_SUB_ADMIN;
    }
    public function isDoctor(): bool
    {
        return $this->role === self::ROLE_DOCTOR;
    }

    // -------------------------------------------------------
    // Gender Helper
    // -------------------------------------------------------
    public function getGenderLabelAttribute(): string
    {
        return match ($this->gender) {
            self::GENDER_MALE => 'Male',
            self::GENDER_FEMALE => 'Female',
            self::GENDER_OTHER => 'Other',
            default => 'N/A',
        };
    }

    // -------------------------------------------------------
    // Avatar Helper
    // -------------------------------------------------------
    public function getAvatarUrlAttribute(): string
    {
        return $this->avatar
            ? asset('storage/' . $this->avatar)
            : asset('assets/images/default-avatar.png');
    }
    public function orders()
    {
        return $this->hasMany(Order::class, 'user_id');
    }
    public function getCreatedAtFormattedAttribute()
    {
        return $this->created_at
            ? Carbon::parse($this->created_at)->format('d M Y')
            : null;
    }
    public function getFullNameAttribute(): string
    {
        $salutation = $this->relationLoaded('salutation')
            ? ($this->salutation?->title ?? '')
            : '';

        return trim($salutation . ' ' . $this->name);
    }
    public function getFullPhoneAttribute(): string
    {
        $code = $this->phone_code ? '+' . $this->phone_code : '';
        $phone = $this->phone ?? '';

        return trim($code . ' ' . $phone);
    }
}