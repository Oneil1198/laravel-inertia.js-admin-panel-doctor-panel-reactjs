<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Str;
use Illuminate\Support\Carbon;

class Blog extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'image',
        'description',
        'author_name',
        'tags',
        'short_description',
        'url',
        'meta_title',
        'meta_description',
        'meta_keyword',
        'status',
        'view_count',
        'created_by',
    ];

    protected $casts = [
        'tags' => 'array',
        'meta_keyword' => 'array'
    ];

    protected $appends = ['created_at_formatted', 'created_by_name'];

    protected static function booted()
    {
        static::creating(function ($blog) {
            $blog->slug = $blog->generateUniqueSlug($blog->title);
            $blog->created_by = auth()->id();
        });
    }

    public function generateUniqueSlug($title, $excludeId = null)
    {
        $slug = Str::slug($title);
        $originalSlug = $slug;
        $counter = 1;

        while (self::where('slug', $slug)
            ->when($excludeId, fn($query) => $query->where('id', '!=', $excludeId))
            ->exists()
        ) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }

    public function getCreatedAtFormattedAttribute()
    {
        return $this->created_at
            ? Carbon::parse($this->created_at)->format('d M Y')
            : null;
    }
    public function getCreatedByNameAttribute()
    {
        return $this->createdBy?->name ?? '--';
    }

    public function createdBy()
    {
        return $this->belongsTo(Admin::class, 'created_by');
    }
}
