<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceDetail extends Model
{
    protected $fillable = [
        'title',
        'image',
        'description',
        'service_id',
        'status'
    ];

    protected $casts = [
        'status' => 'boolean',
    ];
    /**
     * Each ServiceDetail belongs to a Service
     */
    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}
