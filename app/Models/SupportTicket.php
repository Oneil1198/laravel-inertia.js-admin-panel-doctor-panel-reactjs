<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

class SupportTicket extends Model
{
   protected $fillable = [
    'ticket_id', 
    'ticketable_id', 
    'ticketable_type', 
    'subject', 
    'message', 
    'ticket_reply', 
    'status',
    'allocate_user_id',
    'type'
];

protected $appends = ['created_at_formatted'];
    // Auto-generate ticket_id
    protected static function booted()
    {
        static::creating(function ($ticket) {
            $latestTicket = self::latest('id')->first();
            $number = $latestTicket ? intval(substr($latestTicket->ticket_id, 4)) + 1 : 1;
            $ticket->ticket_id = 'TCK-' . str_pad($number, 4, '0', STR_PAD_LEFT);
        });
    }

    public function getCreatedAtFormattedAttribute()
    {
        return $this->created_at
            ? Carbon::parse($this->created_at)->format('d M Y h:i A')
            : null;
    }
    public function ticketable()
    {
        return $this->morphTo();
    }

     public function replies()    {
        return $this->hasMany(SupportTicketReply::class);
    }
}
