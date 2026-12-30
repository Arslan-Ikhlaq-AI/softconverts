<?php

use App\Http\Controllers\Admin\CustomerController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\DownloadController;
use App\Http\Controllers\Admin\EnquiryController;
use App\Http\Controllers\Admin\EnquiryEmailController;
use App\Http\Controllers\Admin\EnquiryReplyController;
use App\Http\Controllers\Admin\GoogleSettingController;
use App\Http\Controllers\Admin\LicenceController;
use App\Http\Controllers\Admin\MailSettingController;
use App\Http\Controllers\Admin\ReleaseController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'can:access-admin'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::prefix('admin')->group(function () {
        Route::redirect('/', '/dashboard');

        Route::get('enquiries', [EnquiryController::class, 'index'])->name('enquiries.index');
        Route::get('enquiries/{enquiry}', [EnquiryController::class, 'show'])->name('enquiries.show');
        Route::patch('enquiries/{enquiry}', [EnquiryController::class, 'update'])->name('enquiries.update');
        Route::delete('enquiries/{enquiry}', [EnquiryController::class, 'destroy'])->name('enquiries.destroy');
        Route::post('enquiries/{enquiry}/replies', [EnquiryReplyController::class, 'store'])->name('enquiries.replies.store');
        Route::post('enquiries/{enquiry}/emails', [EnquiryEmailController::class, 'store'])->name('enquiries.emails.store');

        Route::controller(LicenceController::class)->prefix('licences')->name('licences.')->group(function () {
            Route::get('/', 'index')->name('index');
            Route::post('/', 'store')->name('store');
            Route::get('{licence}', 'show')->name('show');
            Route::put('{licence}', 'update')->name('update');
            Route::post('{licence}/extend', 'extend')->name('extend');
            Route::put('{licence}/block', 'block')->name('block');
            Route::delete('{licence}/devices/{device}', 'release')->name('devices.destroy');
        });

        Route::get('customers', [CustomerController::class, 'index'])->name('customers.index');
        Route::get('customers/{customer}', [CustomerController::class, 'show'])->name('customers.show');
        Route::put('customers/{customer}/password', [CustomerController::class, 'password'])->name('customers.password');
        Route::get('downloads', DownloadController::class)->name('downloads');

        Route::get('releases', [ReleaseController::class, 'index'])->name('releases.index');
        Route::post('releases', [ReleaseController::class, 'store'])->name('releases.store');
        Route::delete('releases/{release}', [ReleaseController::class, 'destroy'])->name('releases.destroy');

        Route::controller(GoogleSettingController::class)->name('google-settings.')->group(function () {
            Route::get('google-settings', 'edit')->name('edit');
            Route::put('google-settings', 'update')->name('update');
            Route::delete('google-settings', 'destroy')->name('destroy');
        });

        Route::get('email-settings', [MailSettingController::class, 'edit'])->name('email-settings.edit');
        Route::put('email-settings', [MailSettingController::class, 'update'])->name('email-settings.update');
        Route::post('email-settings/test', [MailSettingController::class, 'test'])
            ->middleware('throttle:10,1')
            ->name('email-settings.test');
    });
});
