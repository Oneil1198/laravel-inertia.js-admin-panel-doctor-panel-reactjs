<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Carbon\Carbon;

class Order extends Model
{
    const STATUS_ORDER_CONFIRMED = 'order_confirmed';
    const STATUS_IN_TRANSIT = 'in_transit';
    const STATUS_OUT_FOR_DELIVERY = 'out_for_delivery';
    const STATUS_DELIVERY_ATTEMPTED = 'delivery_attempted';
    const STATUS_DELIVERED = 'delivered';
    const STATUS_FAILED_DELIVERY = 'failed_delivery';
    const STATUS_RETURNED = 'returned';
    const STATUS_CANCELLED = 'cancelled';
    // Payment Status
    const PAYMENT_PENDING = 'pending';
    const PAYMENT_SUCCESSFUL = 'successful';
    const PAYMENT_FAILED = 'failed';

    // Payment Mode
    const PAYMENT_COD = 'cod';
    const PAYMENT_ONLINE = 'online';

    protected $fillable = [
        'user_id',
        'sub_total',
        'tax',
        'grand_total',
        'delivery_charges',
        'discount',
        'payment_mode',
        'payment_status',
    ];

    protected $casts = [
        'sub_total' => 'double',
        'tax' => 'double',
        'delivery_charges' => 'double',
        'grand_total' => 'double',
        'discount' => 'double',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected $appends = [
        'grand_total',
        'formatted_created_at',
        'formatted_payment_status',
        'items_count',
        'order_status_summary',
    ];

        /**
     * Get status list with labels
     */
    public static function statusList(): array
    {
        return [
            self::STATUS_ORDER_CONFIRMED => 'Order Confirmed',
            self::STATUS_IN_TRANSIT => 'In Transit',
            self::STATUS_OUT_FOR_DELIVERY => 'Out for Delivery',
            self::STATUS_DELIVERY_ATTEMPTED => 'Delivery Attempted',
            self::STATUS_DELIVERED => 'Delivered',
            self::STATUS_FAILED_DELIVERY => 'Failed Delivery',
            self::STATUS_RETURNED => 'Returned',
            self::STATUS_CANCELLED => 'Cancelled',
        ];
    }

    /**
     * Get payment status list
     */
    public static function paymentStatusList(): array
    {
        return [
            self::PAYMENT_PENDING => 'Pending',
            self::PAYMENT_SUCCESSFUL => 'Successful',
            self::PAYMENT_FAILED => 'Failed',
        ];
    }

    /**
     * Get payment mode list
     */
    public static function paymentModeList(): array
    {
        return [
            self::PAYMENT_COD => 'Cash on Delivery',
            self::PAYMENT_ONLINE => 'Online Payment',
        ];
    }

    /**
     * Relationships
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * Accessors
     */
    protected function grandTotal(): Attribute
    {
        return Attribute::make(
            get: fn() => $this->sub_total + $this->tax + $this->delivery_charges - $this->discount
        );
    }

    protected function formattedCreatedAt(): Attribute
    {
        return Attribute::make(
            get: fn() => $this->created_at ? Carbon::parse($this->created_at)->format('d M Y, h:i A') : 'N/A'
        );
    }

    protected function formattedPaymentStatus(): Attribute
    {
        return Attribute::make(
            get: fn() => self::paymentStatusList()[$this->payment_status] ?? ucfirst($this->payment_status)
        );
    }

    protected function itemsCount(): Attribute
    {
        return Attribute::make(
            get: fn() => $this->items()->count()
        );
    }

    /**
     * Get order status summary from items
     */
    protected function orderStatusSummary(): Attribute
    {
        return Attribute::make(
            get: function () {
                $items = $this->items;
                if ($items->isEmpty()) return 'No items';
                
                $statusCounts = $items->groupBy('status')->map->count();
                $summary = [];
                
                foreach ($statusCounts as $status => $count) {
                    $label = OrderItem::statusList()[$status] ?? ucfirst(str_replace('_', ' ', $status));
                    $summary[] = "$count $label";
                }
                
                return implode(', ', $summary);
            }
        );
    }

    /**
     * Get dominant order status (most common item status)
     */
    public function getDominantStatus()
    {
        $items = $this->items;
        if ($items->isEmpty()) return null;
        
        $statusCounts = $items->groupBy('status')->map->count();
        arsort($statusCounts);
        
        return array_key_first($statusCounts->toArray());
    }

    /**
     * Payment status check methods
     */
    public function isPaymentPending(): bool
    {
        return $this->payment_status === self::PAYMENT_PENDING;
    }

    public function isPaymentSuccessful(): bool
    {
        return $this->payment_status === self::PAYMENT_SUCCESSFUL;
    }

    public function isPaymentFailed(): bool
    {
        return $this->payment_status === self::PAYMENT_FAILED;
    }

    /**
     * Update payment status
     */
    public function updatePaymentStatus(string $status, string $notes = null): bool
    {
        $this->payment_status = $status;
        return $this->save();
    }

    /**
     * Scopes
     */
    public function scopePendingPayment($query)
    {
        return $query->where('payment_status', self::PAYMENT_PENDING);
    }

    public function scopeSuccessfulPayment($query)
    {
        return $query->where('payment_status', self::PAYMENT_SUCCESSFUL);
    }

    public function scopeFailedPayment($query)
    {
        return $query->where('payment_status', self::PAYMENT_FAILED);
    }

    public function scopeCod($query)
    {
        return $query->where('payment_mode', self::PAYMENT_COD);
    }

    public function scopeOnline($query)
    {
        return $query->where('payment_mode', self::PAYMENT_ONLINE);
    }

    public function scopeRecent($query, $days = 7)
    {
        return $query->where('created_at', '>=', now()->subDays($days));
    }

    public function scopeForUser($query, $userId)
    {
        return $query->where('user_id', $userId);
    }

    /**
     * Get payment status color
     */
    public function getPaymentStatusColor(): string
    {
        $colors = [
            self::PAYMENT_PENDING => 'yellow',
            self::PAYMENT_SUCCESSFUL => 'green',
            self::PAYMENT_FAILED => 'red',
        ];
        
        return $colors[$this->payment_status] ?? 'gray';
    }

    /**
     * Get payment mode color
     */
    public function getPaymentModeColor(): string
    {
        return $this->payment_mode === self::PAYMENT_COD ? 'orange' : 'blue';
    }

     public function doctors()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    
}