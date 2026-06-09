<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Slider extends Model
{
    protected $fillable = [
        'image',
        'layer1',
        'layer2',
        'layer3',
        'color',
        'order',
        'status',
    ];

    protected $casts = [
        'status' => 'boolean',
        'order'  => 'integer',
    ];
    protected static function booted(): void
    {
        static::creating(function (Slider $slider) {
            if (empty($slider->order)) {
                $slider->order = (static::max('order') ?? 0) + 1;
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
