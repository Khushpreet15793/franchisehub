<?php

namespace App\Http\Middleware;

use App\Models\FranchiseApplication;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureFranchiseAccess
{
    public function handle(
        Request $request,
        Closure $next
    ): Response {
        $franchiseId = $request->route('franchise');

        $application = FranchiseApplication::query()
            ->whereKey($franchiseId)
            ->where('user_id', $request->user()->id)
            ->where('status', 'approved')
            ->first();

        if (!$application) {
            return response()->json([
                'message' => 'Franchise not found or access denied.',
            ], 404);
        }

        return $next($request);
    }
}