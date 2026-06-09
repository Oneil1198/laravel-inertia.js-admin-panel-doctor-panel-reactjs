<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
   protected $fillable = [
        'title',
        'title_other',
        'image',
        'status'
    ];
    protected $casts = [
        'status' => 'boolean',
    ];
}
