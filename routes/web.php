<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\IncomeController;
use App\Http\Controllers\ReportController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {
    // Dashboard
    Route::get('/', DashboardController::class)->name('dashboard');

    // Income routes
    Route::resource('income', IncomeController::class)->except(['create', 'show', 'edit']);

    // Expense routes
    Route::resource('expense', ExpenseController::class)->except(['create', 'show', 'edit']);

    // Reports
    Route::get('/reports', ReportController::class)->name('reports.index');
});

// Include auth routes
require __DIR__.'/auth.php';
