<?php

use App\Models\User;
use App\Support\SiteContent;
use Inertia\Testing\AssertableInertia;

test('every public page opens', function (string $route, string $component) {
    $this->get(route($route))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->component($component));
})->with([
    ['home', 'site/home'],
    ['products', 'site/products'],
    ['apps', 'site/apps'],
    ['services', 'site/services'],
    ['expertise', 'site/expertise'],
    ['industries', 'site/industries'],
    ['blog', 'site/blog'],
    ['contact', 'site/contact'],
    ['work', 'site/work'],
    ['privacy', 'site/privacy'],
]);

test('every article opens and has its text', function (string $slug) {
    $this->get(route('blog.show', $slug))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('site/blog-post')
            ->where('slug', $slug));

    expect(file_get_contents(resource_path('js/data/blog.ts')))->toContain("'{$slug}': {");
})->with(fn () => array_column(json_decode(file_get_contents(__DIR__.'/../../resources/js/data/content.json'), true)['posts'], 'slug'));

test('an unknown article and the old about page are not found', function (string $url) {
    $this->get($url)->assertNotFound();
})->with(['/blog/not-an-article', '/about']);

test('a public page tells search engines and shared links what it is', function () {
    $this->get('/blog/plan-seo-before-you-build')
        ->assertOk()
        ->assertSee('<meta property="og:title" content="Plan your SEO before you build">', false)
        ->assertSee('"@type":"BlogPosting"', false)
        ->assertDontSee('noindex');

    expect(public_path('images/social.png'))->toBeFile();
});

test('the sign in page stays out of search engines', function () {
    $this->get(route('login'))->assertOk()->assertSee('<meta name="robots" content="noindex">', false);
});

test('the sitemap lists every public page and robots.txt points to it', function () {
    $sitemap = $this->get('/sitemap.xml')->assertOk()->assertHeader('Content-Type', 'application/xml');

    foreach (array_keys(SiteContent::pages()) as $path) {
        $sitemap->assertSee('<loc>'.url($path).'</loc>', false);
        $this->get($path)->assertOk();
    }

    $this->get('/robots.txt')->assertOk()->assertSee('Sitemap: '.url('/sitemap.xml'));
});

test('a missing page shows the branded error page', function () {
    $this->get('/not-a-page')
        ->assertNotFound()
        ->assertSee('This page does not exist')
        ->assertSee('Go to the home page');
});

test('a wrong address takes a customer to the home page and an admin to the dashboard', function (string $url) {
    $this->actingAs(User::factory()->create())->get($url)->assertRedirect(route('home'));
    $this->actingAs(User::factory()->admin()->create())->get($url)->assertRedirect(route('dashboard'));
    $this->get($url, ['Accept' => 'image/webp,*/*'])->assertNotFound();
})->with(['/not-a-page', '/work/unknown', '/admin/licences/999', '/a/b/c']);

test('every response carries the security headers', function () {
    $this->get('/')
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
        ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
});
