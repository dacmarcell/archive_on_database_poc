<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('archives', function () {
    return Inertia::render('archives');
})->middleware(['auth', 'verified'])->name('archives');

require __DIR__.'/settings.php';
