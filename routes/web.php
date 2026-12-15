<?php

use App\Http\Controllers\ProjectEnquiryController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'site/home')->name('home');
Route::inertia('products', 'site/products')->name('products');
Route::inertia('services', 'site/services')->name('services');
Route::inertia('expertise', 'site/expertise')->name('expertise');
Route::inertia('industries', 'site/industries')->name('industries');
Route::inertia('contact', 'site/contact')->name('contact');

Route::inertia('blog', 'site/blog')->name('blog');
Route::get('blog/{post}', fn (string $post) => Inertia::render('site/blog-post', ['slug' => $post]))
    ->whereIn('post', [
        'when-a-spreadsheet-is-no-longer-enough',
        'let-ai-prepare-the-paperwork',
        'plan-seo-before-you-build',
        'before-you-ask-for-a-quote',
    ])
    ->name('blog.show');

Route::get('work/{project}', fn (string $project) => Inertia::render('site/case-study', ['slug' => $project]))
    ->whereIn('project', ['estatecamp', 'abbasi-poultry', 'sds-real-estate', 'medz-solutions'])
    ->name('work.show');

Route::post('project-enquiries', [ProjectEnquiryController::class, 'store'])
    ->middleware('throttle:enquiries')
    ->name('project-enquiries.store');

require __DIR__.'/admin.php';
require __DIR__.'/settings.php';
