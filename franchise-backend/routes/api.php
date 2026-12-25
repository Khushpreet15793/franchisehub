<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\InvitationController;
use App\Http\Controllers\FranchiseApplicationController;
use App\Http\Controllers\FranchiseSalesController;

// Public application submission
Route::post('/franchise-applications', [FranchiseApplicationController::class,'store']);

// Login
Route::post('/login', [AuthController::class,'login'])->middleware('throttle:5,1');

// Invitation
Route::prefix('invitations')->middleware('throttle:10,1')->group(function () {
    Route::get('/validate', [ InvitationController::class,'validateInvitation']);
    Route::post('/accept', [InvitationController::class,'acceptInvitation']);
});

// Authenticated endpoints
Route::middleware('auth:sanctum')->group(function () {

    Route::get('/user', [AuthController::class,'user']);
    Route::post('/logout', [AuthController::class,'logout']);

    // Administrator-only APIs
    Route::middleware('role:admin')->group(function () {

        Route::get('/admin/applications', [FranchiseApplicationController::class,'index']);
        Route::patch('/admin/applications/{application}/status', [FranchiseApplicationController::class,'updateStatus']);
    });
    
    // Franchise sales
    Route::prefix('franchises/{franchise}')->middleware('franchise.owner')->group(function () {

        Route::post('/daily-sales', [FranchiseSalesController::class,'storeDailySales']);
        Route::get('/sales', [FranchiseSalesController::class,'index']);
        Route::get('/summary', [FranchiseSalesController::class,'summary']);
    });
});