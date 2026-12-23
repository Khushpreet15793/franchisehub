<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\FranchiseApplication;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class FranchiseApplicationController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'emailId' => ['required', 'email', 'max:255'],
            'name' => ['required', 'string', 'max:255'],
            'mobile' => ['required', 'string', 'max:20'],
            'address' => ['required', 'string', 'max:2000'],

            'businessName' => ['required', 'string', 'max:255'],
            'siteLocation' => ['required', 'string', 'max:255'],
            'areaDimensions' => ['required', 'string', 'max:100'],
            'floor' => ['required', 'string', 'max:100'],

            'city' => ['required', 'string', 'max:100'],
            'state' => ['required', 'string', 'max:100'],
            'pincode' => ['required', 'string', 'max:10'],

            'ownershipStatus' => [
                'required',
                Rule::in(['owned', 'rental']),
            ],

            'category' => [
                'required',
                Rule::in([
                    'bakery',
                    'fast-food',
                    'non-vegetarian',
                ]),
            ],
        ]);

        $application = FranchiseApplication::create([
            'email_id' => $validated['emailId'],
            'name' => $validated['name'],
            'mobile' => $validated['mobile'],
            'address' => $validated['address'],

            'business_name' => $validated['businessName'],
            'site_location' => $validated['siteLocation'],
            'area_dimensions' => $validated['areaDimensions'],
            'floor' => $validated['floor'],

            'city' => $validated['city'],
            'state' => $validated['state'],
            'pincode' => $validated['pincode'],

            'ownership_status' => $validated['ownershipStatus'],
            'category' => $validated['category'],
        ]);

        return response()->json([
            'message' => 'Franchise application submitted successfully.',
            'application' => $application,
        ], 201);
    }
}