<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FranchiseApplication extends Model
{
    protected $fillable = [
        'email_id',
        'name',
        'mobile',
        'address',
        'business_name',
        'site_location',
        'area_dimensions',
        'floor',
        'city',
        'state',
        'pincode',
        'ownership_status',
        'category',
        'status',
        'rejection_reason',
        'reviewed_at',

        'invitation_token_hash',
        'invitation_expires_at',
        'invitation_accepted_at',
    ];

    protected function casts(): array
    {
        return [
            'reviewed_at' => 'datetime',
            'invitation_expires_at' => 'datetime',
            'invitation_accepted_at' => 'datetime',
        ];
    }

    public function sales(): HasMany
    {
        return $this->hasMany(FranchiseSale::class, 'franchise_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
