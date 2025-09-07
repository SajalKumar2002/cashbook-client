<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return Inertia::render("Credit");
});

Route::inertia('/credit', 'Credit');

Route::get('/debit', function () {
    return Inertia::render('Debit');
});