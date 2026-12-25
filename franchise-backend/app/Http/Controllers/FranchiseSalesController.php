<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\FranchiseApplication;
use App\Models\FranchiseSale;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

class FranchiseSalesController extends Controller
{

    public function index(Request $request,FranchiseApplication $franchise)
 {
        abort_unless(   $franchise->status === 'approved',404,'Approved franchise not found.');

        $validated = $request->validate([
            'from' => [ 'nullable', 'date',],
            'to' => [ 'nullable', 'date', 'after_or_equal:from' ],
            'page' => ['nullable','integer','min:1'],
            'per_page' => ['nullable','integer','min:1','max:100'],
        ]);

        $query = $franchise->sales();

        if (!empty($validated['from'])) {
            $query->where('sale_date', '>=', $validated['from']);
        }

        if (!empty($validated['to'])) {
            $query->where('sale_date', '<=', $validated['to']);
        }

        // Calculate totals for the entire filtered period,
        // not just the current pagination page.
        $totals = (clone $query)
            ->selectRaw('
                COALESCE(SUM(total_sales), 0) as total_sales,
                COALESCE(SUM(total_customers), 0) as total_customers,
                COUNT(*) as days_recorded
            ')
            ->first();

        $perPage = $validated['per_page'] ?? 10;

        $sales = $query
            ->orderByDesc('sale_date')
            ->paginate($perPage);

        return response()->json([
            'data' => $sales->items(),

            'summary' => [
                'total_sales' => $totals->total_sales,
                'total_customers' => (int) $totals->total_customers,
                'days_recorded' => (int) $totals->days_recorded,
            ],

            'filters' => [
                'from' => $validated['from'] ?? null,
                'to' => $validated['to'] ?? null,
            ],

            'pagination' => [
                'current_page' => $sales->currentPage(),
                'last_page' => $sales->lastPage(),
                'per_page' => $sales->perPage(),
                'total' => $sales->total(),
            ],
        ]);
    }
    
    public function storeDailySales(Request $request,FranchiseApplication $franchise) {
        // Only approved applications can have sales.
        abort_unless(
            $franchise->status === 'approved',
            404,
            'Approved franchise not found.'
        );

        $validated = $request->validate([
            'sale_date' => [
                'required',
                'date',
                'before_or_equal:today',
            ],

            'total_sales' => [
                'required',
                'numeric',
                'min:0',
                'max:9999999999.99',
            ],

            'total_customers' => [
                'required',
                'integer',
                'min:0',
            ],
        ]);

        $sale = $franchise->sales()->updateOrCreate(
            [
                'sale_date' => $validated['sale_date'],
            ],
            [
                'total_sales' => $validated['total_sales'],
                'total_customers' => $validated['total_customers'],
            ]
        );

        return response()->json([
            'message' => $sale->wasRecentlyCreated
                ? 'Daily sales recorded successfully.'
                : 'Daily sales updated successfully.',

            'sale' => $sale,
        ], $sale->wasRecentlyCreated ? 201 : 200);
    }

    public function summary(FranchiseApplication $franchise) {
        abort_unless(
            $franchise->status === 'approved',
            404,
            'Approved franchise not found.'
        );

        $baseQuery = FranchiseSale::query()
            ->where('franchise_id', $franchise->id);

        $today = today()->toDateString();

        $monthStart = now()->startOfMonth()->toDateString();

        $monthEnd = today()->toDateString();

        // Today's summary
        $todaySummary = $this->getSalesTotals(
            (clone $baseQuery)->where('sale_date', $today)
        );

        // Current month's summary
        $monthSummary = $this->getSalesTotals(
            (clone $baseQuery)->whereBetween(
                'sale_date',
                [$monthStart, $monthEnd]
            )
        );

        // All-time summary
        $allTimeSummary = $this->getSalesTotals(
            clone $baseQuery
        );

        return response()->json([
            'franchise' => [
                'id' => $franchise->id,
                'business_name' => $franchise->business_name,
                'city' => $franchise->city,
                'category' => $franchise->category,
            ],

            'today' => [
                'date' => $today,
                ...$todaySummary,
            ],

            'this_month' => [
                'from' => $monthStart,
                'to' => $monthEnd,
                ...$monthSummary,
            ],

            'all_time' => $allTimeSummary,
        ]);
    }


    private function getSalesTotals(Builder $query): array
    {
        $totals = $query
            ->selectRaw('
                COALESCE(SUM(total_sales), 0) as total_sales,
                COALESCE(SUM(total_customers), 0) as total_customers,
                COUNT(*) as days_recorded
            ')
            ->first();

        return [
            'total_sales' => $totals->total_sales,
            'total_customers' => (int) $totals->total_customers,
            'days_recorded' => (int) $totals->days_recorded,
        ];
    }
}
