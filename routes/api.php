<?php

use App\Http\Controllers\Api\LicenceController;
use Illuminate\Support\Facades\Route;

// The desktop apps in use depend on these addresses and answers: add to them, never change them
Route::middleware('throttle:licences')->prefix('licences')->name('api.licences.')->group(function () {
    Route::post('activate', [LicenceController::class, 'activate'])->name('activate');
    Route::post('check', [LicenceController::class, 'check'])->name('check');
});
