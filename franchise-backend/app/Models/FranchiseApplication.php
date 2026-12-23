<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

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
    ];
}
