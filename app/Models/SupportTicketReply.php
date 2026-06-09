<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

class SupportTicketReply extends Model
{
    protected $fillable = [
        'support_ticket_id',
        'replyable_id',
        'replyable_type',
        'message',
    ];

    protected $appends = ['created_at_formatted'];
    
    /**
     * Ticket reference
     */
    public function ticket(): BelongsTo
    {
        return $this->belongsTo(SupportTicket::class);
    }

    /**
     * Admin / User / Sub-Admin who replied
     */
    public function replyable(): MorphTo
    {
        return $this->morphTo();
    }
    
    public function getCreatedAtFormattedAttribute()
    {
        return $this->created_at
            ? Carbon::parse($this->created_at)->format('d M Y h:i A')
            : null;
    }
}
