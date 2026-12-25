<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\FranchiseApplication;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;
use App\Mail\FranchiseApplicationStatusMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;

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

    public function index(Request $request)
    {
        $validated = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'status' => ['nullable', Rule::in(['pending', 'approved', 'rejected'])],
            'page' => ['nullable', 'integer', 'min:1'],
            'per_page' => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $query = FranchiseApplication::query();

        // Search across applicant and business information.
        $query->when($validated['search'] ?? null, function ($query, $search) {
            $query->where(function ($query) use ($search) {
                $query->where('name', 'ilike', "%{$search}%")
                    ->orWhere('email_id', 'ilike', "%{$search}%")
                    ->orWhere('mobile', 'ilike', "%{$search}%")
                    ->orWhere('business_name', 'ilike', "%{$search}%")
                    ->orWhere('city', 'ilike', "%{$search}%");
            });
        });

        // Filter by application status.
        $query->when($validated['status'] ?? null, function ($query, $status) {
            $query->where('status', $status);
        });

        // Newest applications first.
        $applications = $query
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->paginate($validated['per_page'] ?? 10);

        return response()->json([
            'data' => $applications->items(),

            'pagination' => [
                'current_page' => $applications->currentPage(),
                'last_page' => $applications->lastPage(),
                'per_page' => $applications->perPage(),
                'total' => $applications->total(),
            ],
        ]);
    }


    // public function updateStatus(Request $request, FranchiseApplication $application)
    // {
    //     // 1. Validate the incoming request.
    //     $validated = $request->validate([
    //         'status' => [
    //             'required',
    //             Rule::in(['approved', 'rejected']),
    //         ],
    //         'rejection_reason' => [
    //             'nullable',
    //             'required_if:status,rejected',
    //             'string',
    //             'max:2000',
    //         ],
    //     ]);

    //     // 2. Update the application inside a database transaction.
    //     $updatedApplication = DB::transaction(function () use ($application, $validated) {

    //         // Lock the record to prevent simultaneous status updates.
    //         $application = FranchiseApplication::query()
    //             ->whereKey($application->id)
    //             ->lockForUpdate()
    //             ->firstOrFail();

    //         // Only pending applications can be reviewed.
    //         if ($application->status !== 'pending') {
    //             return null;
    //         }

    //         // Update the existing application record.
    //         $application->update([
    //             'status' => $validated['status'],
    //             'rejection_reason' => $validated['status'] === 'rejected'
    //                 ? $validated['rejection_reason']
    //                 : null,
    //             'reviewed_at' => now(),
    //         ]);

    //         return $application->fresh();
    //     });

    //     // 3. Return a conflict if the application was already reviewed.
    //     if (!$updatedApplication) {
    //         return response()->json([
    //             'message' => 'This application has already been reviewed.',
    //         ], 409);
    //     }

    //     // 4. Return the updated application.
    //     return response()->json([
    //         'message' => 'Application status updated successfully.',
    //         'application' => $updatedApplication,
    //     ]);
    // }


// public function updateStatus(Request $request, FranchiseApplication $application)
// {
//     $validated = $request->validate([
//         'status' => [
//             'required',
//             Rule::in(['approved', 'rejected']),
//         ],
//         'rejection_reason' => [
//             'nullable',
//             'required_if:status,rejected',
//             'string',
//             'max:2000',
//         ],
//     ]);

//     $updatedApplication = DB::transaction(function () use ($application, $validated) {

//         // Lock the application while processing the status update.
//         $application = FranchiseApplication::query()
//             ->whereKey($application->id)
//             ->lockForUpdate()
//             ->firstOrFail();

//         // Prevent an already reviewed application from being changed.
//         if ($application->status !== 'pending') {
//             return null;
//         }

//         // Update the application.
//         $application->update([
//             'status' => $validated['status'],
//             'rejection_reason' => $validated['status'] === 'rejected'
//                 ? $validated['rejection_reason']
//                 : null,
//             'reviewed_at' => now(),
//         ]);

//         // Queue the email inside the same database transaction.
//         Mail::to($application->email_id)->queue(
//             new FranchiseApplicationStatusMail(
//                 application: $application,
//                 status: $validated['status'],
//                 rejectionReason: $validated['rejection_reason'] ?? null
//             )
//         );

//         return $application->fresh();
//     });

//     if (!$updatedApplication) {
//         return response()->json([
//             'message' => 'This application has already been reviewed.',
//         ], 409);
//     }

//     return response()->json([
//         'message' => 'Application status updated successfully. Email notification queued.',
//         'application' => $updatedApplication,
//     ]);
// }

public function updateStatus(Request $request, FranchiseApplication $application)
{
    $validated = $request->validate([
        'status' => [
            'required',
            Rule::in(['approved', 'rejected']),
        ],
        'rejection_reason' => [
            'nullable',
            'required_if:status,rejected',
            'string',
            'max:2000',
        ],
    ]);

    // Update the application and generate the invitation token
    // within one database transaction.
    $result = DB::transaction(function () use ($application, $validated) {

        $application = FranchiseApplication::query()
            ->whereKey($application->id)
            ->lockForUpdate()
            ->firstOrFail();

        // Only pending applications can be reviewed.
        if ($application->status !== 'pending') {
            return null;
        }

        $invitationToken = null;

        if ($validated['status'] === 'approved') {
            // Generate a cryptographically secure random token.
            $invitationToken = Str::random(64);
        }

        $application->update([
            'status' => $validated['status'],

            'rejection_reason' => $validated['status'] === 'rejected'
                ? $validated['rejection_reason']
                : null,

            'reviewed_at' => now(),

            'invitation_token_hash' => $invitationToken
                ? hash('sha256', $invitationToken)
                : null,

            'invitation_expires_at' => $invitationToken
                ? now()->addHours(48)
                : null,

            'invitation_accepted_at' => null,
        ]);

        return [
            'application' => $application->fresh(),
            'invitation_token' => $invitationToken,
        ];
    });

    // Application was already reviewed.
    if (!$result) {
        return response()->json([
            'message' => 'This application has already been reviewed.',
        ], 409);
    }

    $updatedApplication = $result['application'];
    $invitationToken = $result['invitation_token'];

    // Build an invitation URL only for approved applications.
    $invitationUrl = null;

    if ($invitationToken) {
        $frontendUrl = rtrim(config('app.frontend_url'), '/');

        $invitationUrl = $frontendUrl . '/accept-invitation?' .
            http_build_query([
                'token' => $invitationToken,
            ]);
    }

    // Queue the email after the database transaction has committed.
    Mail::to($updatedApplication->email_id)->queue(
        new FranchiseApplicationStatusMail(
            application: $updatedApplication,
            status: $validated['status'],
            rejectionReason: $validated['rejection_reason'] ?? null,
            invitationUrl: $invitationUrl
        )
    );
    

    Log::info('Franchise status email queued', [
        'application_id' => $updatedApplication->id,
        'status' => $validated['status'],
        'email' => $updatedApplication->email_id,
    ]);

    return response()->json([
        'message' => $validated['status'] === 'approved'
            ? 'Application approved. Invitation email queued.'
            : 'Application rejected. Notification email queued.',
        'application' => $updatedApplication,
    ]);
}


}