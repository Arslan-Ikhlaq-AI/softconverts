<?php

namespace App\Models;

use App\Enums\Platform;
use App\Support\SiteContent;
use Database\Factories\ReleaseFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

/**
 * One installer of a desktop app. The file is in private storage, so it is only given to customers.
 *
 * @property int $id
 * @property string $app
 * @property Platform $platform
 * @property string $version
 * @property string $path
 * @property string $file_name
 * @property int $size
 * @property string $sha256
 */
#[Fillable(['app', 'platform', 'version', 'path', 'file_name', 'size', 'sha256'])]
#[Hidden(['path'])]
class Release extends Model
{
    /** @use HasFactory<ReleaseFactory> */
    use HasFactory;

    /**
     * @return HasMany<Download, $this>
     */
    public function downloads(): HasMany
    {
        return $this->hasMany(Download::class);
    }

    public static function latestFor(string $app, Platform $platform): ?self
    {
        return self::where('app', $app)->where('platform', $platform)->latest('id')->first();
    }

    /**
     * The newest installer for each system.
     *
     * @return Collection<int, self>
     */
    public static function current(string $app): Collection
    {
        return self::whereIn('id', self::where('app', $app)->selectRaw('max(id)')->groupBy('platform'))
            ->orderByDesc('platform')
            ->get();
    }

    /**
     * Files an installer that is already on this server.
     */
    public static function publish(string $app, Platform $platform, string $version, string $file): self
    {
        $name = "{$app}-{$version}.{$platform->extension()}";
        $stream = fopen($file, 'rb') ?: throw new \RuntimeException("Cannot read {$file}");
        $path = "releases/{$app}/{$platform->value}/{$name}";

        Storage::disk('local')->writeStream($path, $stream);
        fclose($stream);

        return self::create([
            'app' => $app,
            'platform' => $platform,
            'version' => $version,
            'path' => $path,
            'file_name' => $name,
            'size' => (int) filesize($file),
            'sha256' => (string) hash_file('sha256', $file),
        ]);
    }

    public function appName(): string
    {
        return SiteContent::app($this->app)['name'] ?? $this->app;
    }

    protected function casts(): array
    {
        return ['platform' => Platform::class];
    }
}
