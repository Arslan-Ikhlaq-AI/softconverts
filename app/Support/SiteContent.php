<?php

namespace App\Support;

/**
 * The titles and descriptions of every public page, read from the file that the website also uses.
 *
 * It decides which projects and articles open, and what search engines and shared links show.
 *
 * @phpstan-type Page array{title: string, description: string, published?: string}
 */
class SiteContent
{
    /** @var array<string, Page>|null */
    private static ?array $pages = null;

    /**
     * Every public page by its path.
     *
     * @return array<string, Page>
     */
    public static function pages(): array
    {
        if (self::$pages !== null) {
            return self::$pages;
        }

        $content = self::read();
        $pages = $content['pages'];

        foreach ($content['projects'] as $project) {
            $pages["/work/{$project['slug']}"] = [
                'title' => "{$project['name']} case study",
                'description' => $project['summary'],
            ];
        }

        foreach ($content['apps'] as $app) {
            $pages["/apps/{$app['slug']}"] = [
                'title' => "{$app['name']}: {$app['kind']}",
                'description' => $app['summary'],
            ];
        }

        foreach ($content['posts'] as $post) {
            $pages["/blog/{$post['slug']}"] = [
                'title' => $post['title'],
                'description' => $post['summary'],
                'published' => $post['date'],
            ];
        }

        return self::$pages = $pages;
    }

    /**
     * What search engines and shared links show for a path, or null when it is not a public page.
     *
     * @return array{title: string, description: string, published?: string, url: string, image: string}|null
     */
    public static function meta(string $path): ?array
    {
        $path = '/'.trim($path, '/');
        $page = self::pages()[$path] ?? null;

        return $page ? [...$page, 'url' => url($path), 'image' => url('/images/social.png')] : null;
    }

    /**
     * The company, and the article when the page is one, in the form that search engines read.
     *
     * @param  array{title: string, description: string, published?: string, url: string, image: string}  $meta
     * @return array<string, mixed>
     */
    public static function structuredData(array $meta): array
    {
        $company = [
            '@type' => 'Organization',
            '@id' => url('/').'#organization',
            'name' => config('app.name'),
            'url' => url('/'),
            'logo' => url('/apple-touch-icon.png'),
            'email' => config('mail.contact_address'),
            'description' => self::pages()['/']['description'],
        ];

        $article = isset($meta['published']) ? [
            '@type' => 'BlogPosting',
            'headline' => $meta['title'],
            'description' => $meta['description'],
            'datePublished' => $meta['published'],
            'mainEntityOfPage' => $meta['url'],
            'image' => $meta['image'],
            'author' => ['@id' => $company['@id']],
            'publisher' => ['@id' => $company['@id']],
        ] : null;

        return ['@context' => 'https://schema.org', '@graph' => $article ? [$company, $article] : [$company]];
    }

    /**
     * @param  'projects'|'posts'|'apps'  $list
     * @return list<string>
     */
    public static function slugs(string $list): array
    {
        return array_column(self::read()[$list], 'slug');
    }

    /**
     * The desktop apps that customers can download.
     *
     * @return list<array{slug: string, name: string, kind: string, headline: string, summary: string, trial_days: int}>
     */
    public static function apps(): array
    {
        return self::read()['apps'];
    }

    /**
     * @return array{slug: string, name: string, kind: string, headline: string, summary: string, trial_days: int}|null
     */
    public static function app(string $slug): ?array
    {
        return array_column(self::apps(), null, 'slug')[$slug] ?? null;
    }

    /**
     * @return array{
     *     pages: array<string, Page>,
     *     projects: list<array{slug: string, name: string, headline: string, summary: string}>,
     *     apps: list<array{slug: string, name: string, kind: string, headline: string, summary: string, trial_days: int}>,
     *     posts: list<array{slug: string, title: string, summary: string, topic: string, date: string}>,
     * }
     */
    private static function read(): array
    {
        return json_decode((string) file_get_contents(resource_path('js/data/content.json')), true, flags: JSON_THROW_ON_ERROR);
    }
}
