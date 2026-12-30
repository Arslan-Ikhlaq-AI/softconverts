<?php

use App\Http\Controllers\ProjectEnquiryController;
use App\Http\Controllers\Site\AccountController;
use App\Http\Controllers\Site\AccountDetailsController;
use App\Http\Controllers\Site\DesktopAppController;
use App\Http\Controllers\Site\GoogleLoginController;
use App\Support\SiteContent;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'site/home')->name('home');
Route::inertia('products', 'site/products')->name('products');
Route::inertia('services', 'site/services')->name('services');
Route::inertia('expertise', 'site/expertise')->name('expertise');
Route::inertia('industries', 'site/industries')->name('industries');
Route::inertia('contact', 'site/contact')->name('contact');
Route::inertia('privacy', 'site/privacy')->name('privacy');

Route::inertia('work', 'site/work')->name('work');
Route::permanentRedirect('work/stationerydesk', '/work/soft-stationery');
Route::get('work/{project}', fn (string $project) => Inertia::render('site/case-study', ['slug' => $project]))
    ->whereIn('project', SiteContent::slugs('projects'))
    ->name('work.show');

Route::inertia('apps', 'site/apps')->name('apps');
// Its name on the day it was first published
Route::permanentRedirect('apps/stationerydesk', '/apps/soft-stationery');
Route::whereIn('app', SiteContent::slugs('apps'))->controller(DesktopAppController::class)->group(function () {
    Route::get('apps/{app}', 'show')->name('apps.show');
    Route::get('apps/{app}/download/{platform}', 'download')->middleware('auth')->name('apps.download');
});
Route::get('downloads/{release}', [DesktopAppController::class, 'file'])
    ->middleware(['auth', 'throttle:20,1'])
    ->name('apps.file');
Route::get('downloads/{release}/for/{user}', [DesktopAppController::class, 'command'])
    ->middleware(['signed:relative', 'throttle:20,1'])
    ->name('apps.command');
Route::get('account', AccountController::class)->middleware('auth')->name('account');
Route::middleware('auth')->controller(AccountDetailsController::class)->group(function () {
    Route::get('account/details', 'edit')->name('account.details.edit');
    Route::put('account/details', 'update')->name('account.details.update');
});
Route::middleware(['guest', 'throttle:20,1'])->controller(GoogleLoginController::class)->group(function () {
    Route::get('auth/google', 'redirect')->name('google.redirect');
    Route::get('auth/google/callback', 'callback')->name('google.callback');
});

Route::inertia('blog', 'site/blog')->name('blog');
Route::get('blog/{post}', fn (string $post) => Inertia::render('site/blog-post', ['slug' => $post]))
    ->whereIn('post', SiteContent::slugs('posts'))
    ->name('blog.show');

Route::post('project-enquiries', [ProjectEnquiryController::class, 'store'])
    ->middleware('throttle:enquiries')
    ->name('project-enquiries.store');

Route::get('sitemap.xml', fn () => response()
    ->view('sitemap', ['pages' => SiteContent::pages()])
    ->header('Content-Type', 'application/xml'))->name('sitemap');
Route::get('robots.txt', fn () => response("User-agent: *\nDisallow:\n\nSitemap: ".route('sitemap')."\n")
    ->header('Content-Type', 'text/plain'))->name('robots');

require __DIR__.'/admin.php';
require __DIR__.'/settings.php';

// Runs for unknown addresses too, so that the error handling knows who is logged in
Route::fallback(fn () => abort(404));
