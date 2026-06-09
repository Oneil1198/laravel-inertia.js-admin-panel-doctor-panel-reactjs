<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ClinicalSpeciality extends Model
{
    protected $fillable = ['title', 'is_active'];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    // -------------------------------------------------------
    // Relationships
    // -------------------------------------------------------
    public function users()
    {
        return $this->hasMany(User::class, 'clinical_speciality_id');
    }

    // -------------------------------------------------------
    // Scopes
    // -------------------------------------------------------
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
    public static function getClinicalSpecialityList()
   {
        return self::select('id', 'title')->where('is_active', true)->get();
    }
}