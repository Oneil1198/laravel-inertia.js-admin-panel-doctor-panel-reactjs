<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    protected $fillable = [
        'name',
        'content',
        'image',
        'status',
        'order',
    ];

    protected $casts = [
        'status' => 'boolean',
        'order'  => 'integer',
    ];
    protected static function booted(): void
    {
        static::creating(function (Testimonial $testimonial) {
            if (empty($testimonial->order)) {
                $testimonial->order = (static::max('order') ?? 0) + 1;
            }
        });
    }

    //  Scopes
    public function scopeActive($query)
    {
        return $query->where('status', true);
    }

    public function scopeOrdered($query)
    {
        return $query->orderBy('order', 'asc');
    }
}
