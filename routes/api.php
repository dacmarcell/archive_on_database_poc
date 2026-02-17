<?php

use App\Http\Controllers\ArchiveController;
use App\Http\Controllers\CustomerController;
use Illuminate\Support\Facades\Route;

Route::get('/ping', function () {
    return response()->json(['message' => 'API funcionando']);
});

Route::apiResource('customers', CustomerController::class);

Route::get('/archives', [ArchiveController::class, 'index']);
Route::delete('/archives/{archive}', [ArchiveController::class,'destroy']);