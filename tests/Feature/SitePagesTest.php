<?php

use Inertia\Testing\AssertableInertia;

test('every page in the top menu opens', function (string $route, string $component) {
    $this->get(route($route))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->component($component));
})->with([
    ['home', 'site/home'],
    ['products', 'site/products'],
    ['services', 'site/services'],
    ['expertise', 'site/expertise'],
    ['industries', 'site/industries'],
    ['blog', 'site/blog'],
    ['contact', 'site/contact'],
]);

test('every article written for the blog opens', function () {
    preg_match_all("/slug: '([^']+)'/", file_get_contents(resource_path('js/data/blog.ts')), $matches);

    expect($matches[1])->not->toBeEmpty();

    foreach ($matches[1] as $slug) {
        $this->get(route('blog.show', $slug))
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('site/blog-post')
                ->where('slug', $slug));
    }
});

test('an unknown article and the old about page are not found', function (string $url) {
    $this->get($url)->assertNotFound();
})->with(['/blog/not-an-article', '/about']);
