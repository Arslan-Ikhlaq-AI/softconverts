<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\EnquiryController;
use App\Http\Controllers\Admin\EnquiryEmailController;
use App\Http\Controllers\Admin\EnquiryReplyController;
use App\Http\Controllers\Admin\MailSettingController;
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

        Route::get('email-settings', [MailSettingController::class, 'edit'])->name('email-settings.edit');
        Route::put('email-settings', [MailSettingController::class, 'update'])->name('email-settings.update');
        Route::post('email-settings/test', [MailSettingController::class, 'test'])
            ->middleware('throttle:10,1')
            ->name('email-settings.test');
    });
});
