<?php

use Illuminate\Support\Facades\Route;

Route::middleware(['guest'])->group(function () {
    Route::group(['prefix' => 'login'], function () {
        Route::get('/', [App\Http\Controllers\Auth\LoginController::class, 'index'])->name('login');
        Route::post('/', [App\Http\Controllers\Auth\LoginController::class, 'store'])->name('login.attempt');
    });
});

Route::middleware(['auth'])->group(function () {
    Route::post('logout', [App\Http\Controllers\Auth\LogoutController::class, 'destroy'])->name('logout');

    // Profile routes
    Route::get('/profile', [App\Http\Controllers\Auth\ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [App\Http\Controllers\Auth\ProfileController::class, 'update'])->name('profile.update');
    Route::put('/profile/password', [App\Http\Controllers\Auth\ProfileController::class, 'updatePassword'])->name('profile.password');
});
