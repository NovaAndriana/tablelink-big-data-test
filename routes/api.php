<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\DashboardController;

Route::prefix('dashboard')->group(function () {
    Route::get('/summary', [DashboardController::class, 'summary']);
    Route::get('/revenue-trend', [DashboardController::class, 'revenueTrend']);
    Route::get('/top-items', [DashboardController::class, 'topItems']);
    Route::get('/distribution', [DashboardController::class, 'distribution']);
    Route::get('/transactions', [DashboardController::class, 'transactions']);
});

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
