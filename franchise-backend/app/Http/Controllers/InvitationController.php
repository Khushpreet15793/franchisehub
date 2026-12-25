<?php
namespace App\Http\Controllers;

use App\Models\FranchiseApplication;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class InvitationController extends Controller
{
    /**
     * Validate an invitation link before displaying the acceptance form.
     */
    public function validateInvitation(Request $request)
    {
        $validated = $request->validate([
            'token' => ['required', 'string', 'size:64'],
        ]);

        $application = $this->findValidInvitation($validated['token']);

        $email = strtolower(trim($application->email_id));

        $existingUser = User::query()
            ->whereRaw('LOWER(email) = ?', [$email])
            ->first();

        if ($existingUser && $existingUser->role !== 'franchise_owner') {
            return response()->json([
                'message' => 'This invitation cannot be associated with this account.',
            ], 409);
        }

        return response()->json([
            'message' => 'Invitation is valid.',
            'invitation' => [
                'name' => $application->name,
                'email' => $application->email_id,
                'business_name' => $application->business_name,
                'existing_account' => (bool) $existingUser,
                'expires_at' => $application->invitation_expires_at,
            ],
        ]);
    }

    /**
     * Accept invitation and create or associate the franchise owner account.
     */
    public function acceptInvitation(Request $request)
    {
        $validated = $request->validate([
            'token' => ['required', 'string', 'size:64'],
            'name' => ['nullable', 'string', 'max:255'],
            'password' => ['nullable', 'string', 'min:8', 'confirmed'],
        ]);

        $user = DB::transaction(function () use ($validated) {

            // Lock the application to prevent two simultaneous acceptances.
            $application = FranchiseApplication::query()
                ->where(
                    'invitation_token_hash',
                    hash('sha256', $validated['token'])
                )
                ->lockForUpdate()
                ->first();

            if (
                !$application ||
                $application->status !== 'approved' ||
                !$application->invitation_expires_at ||
                $application->invitation_expires_at->isPast() ||
                $application->invitation_accepted_at
            ) {
                throw ValidationException::withMessages([
                    'token' => ['This invitation is invalid, expired, or already used.'],
                ]);
            }

            $email = strtolower(trim($application->email_id));

            $user = User::query()
                ->whereRaw('LOWER(email) = ?', [$email])
                ->lockForUpdate()
                ->first();

            if ($user) {
                if ($user->role !== 'franchise_owner') {
                    throw ValidationException::withMessages([
                        'email' => ['This invitation cannot be associated with this account.'],
                    ]);
                }

                // Reuse an existing franchise owner account.
            } else {
                if (
                    empty($validated['name']) ||
                    empty($validated['password'])
                ) {
                    throw ValidationException::withMessages([
                        'password' => [
                            'Name and password are required to create your account.',
                        ],
                    ]);
                }

                $user = new User();

                $user->name = $validated['name'];
                $user->email = $email;
                $user->password = $validated['password'];
                $user->role = 'franchise_owner';

                $user->save();
            }

            // Associate this approved application with its owner.
            $application->user()->associate($user);

            // Invalidate the invitation after successful acceptance.
            $application->invitation_accepted_at = now();
            $application->invitation_token_hash = null;
            $application->invitation_expires_at = null;

            $application->save();

            return $user;
        });

        // Establish the authenticated Sanctum SPA session.
        Auth::guard('web')->login($user);

        $request->session()->regenerate();

        return response()->json([
            'message' => 'Invitation accepted successfully.',
            'user' => $this->userData($user),
        ]);
    }

    /**
     * Find an invitation using its hashed token.
     */
    private function findValidInvitation(string $token): FranchiseApplication
    {
        $application = FranchiseApplication::query()
            ->where('invitation_token_hash', hash('sha256', $token))
            ->first();

        if (
            !$application ||
            $application->status !== 'approved' ||
            !$application->invitation_expires_at ||
            $application->invitation_expires_at->isPast() ||
            $application->invitation_accepted_at
        ) {
            throw ValidationException::withMessages([
                'token' => ['This invitation is invalid, expired, or already used.'],
            ]);
        }

        return $application;
    }

    /**
     * Return authenticated user information for the frontend.
     */
    private function userData(User $user): array
    {
        $franchises = [];

        if ($user->role === 'franchise_owner') {
            $franchises = $user->franchiseApplications()
                ->where('status', 'approved')
                ->get([
                    'id',
                    'business_name',
                    'city',
                    'state',
                    'category',
                ]);
        }

        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
            'franchises' => $franchises,
        ];
    }
}
