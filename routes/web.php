<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return Inertia::render("CreditPage");
});

Route::inertia('/credit', 'CreditPage');

Route::get('/debit', function () {
    return Inertia::render('DebitPage');
});