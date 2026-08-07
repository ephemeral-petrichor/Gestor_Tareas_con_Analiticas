<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    protected $fillable = [
        'folio',
        'technician_id',
        'client_id',
        'device_name',
        'owner_name',
        'problem',
        'description',
        'diagnosis',
        'materials',
        'progress_percentage',
        'status',
        'review_fee',
        'extra_cost',
        'estimated_delivery_date',
    ];

    public function technician()
    {
        return $this->belongsTo(User::class, 'technician_id');
    }

    public function client()
    {
        return $this->belongsTo(User::class, 'client_id');
    }

    public function updates()
    {
        return $this->hasMany(TicketUpdate::class);
    }
}
