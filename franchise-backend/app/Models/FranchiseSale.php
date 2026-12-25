<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FranchiseSale extends Model
{
    protected $fillable = [
        'franchise_id',
        'sale_date',
        'total_sales',
        'total_customers',
    ];

    protected function casts(): array
    {
        return [
            'sale_date' => 'date:Y-m-d',
            'total_sales' => 'decimal:2',
            'total_customers' => 'integer',
        ];
    }

    public function franchise(): BelongsTo
    {
        return $this->belongsTo(
            FranchiseApplication::class,
            'franchise_id'
        );
    }
}