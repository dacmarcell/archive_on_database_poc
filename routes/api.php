<?php

use App\Http\Controllers\ArchiveController;
use App\Http\Controllers\CustomerController;
use Illuminate\Support\Facades\Route;

Route::get('/ping', function () {
    return response()->json(['message' => 'API funcionando']);
});

// O grupo "web" traz a sessão do login e a proteção CSRF para o frontend.
Route::middleware(['web', 'auth', 'verified'])->group(function () {
    Route::apiResource('customers', CustomerController::class);

    Route::get('/archives', [ArchiveController::class, 'index']);
    Route::delete('/archives/{archive}', [ArchiveController::class, 'destroy']);
});
