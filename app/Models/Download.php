<?php

namespace App\Models;

use App\Enums\Platform;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

/**
 * One time that a customer fetched an installer.
 *
 * @property int $id
 * @property string $app
 * @property Platform $platform
 * @property string $version
 * @property string $via
 * @property CarbonInterface $created_at
 */
#[Fillable(['user_id', 'release_id', 'app', 'platform', 'version', 'via', 'ip', 'user_agent'])]
class Download extends Model
{
    public const UPDATED_AT = null;

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @param  'website'|'command'  $via
     */
    public static function record(Request $request, Release $release, int $userId, string $via): void
    {
        // A browser that resumes a broken download asks for the rest of the file: that is still one download
        $range = (string) $request->header('Range');

        if (! $request->isMethod('GET') || ($range !== '' && ! str_starts_with($range, 'bytes=0-'))) {
            return;
        }

        self::create([
            'user_id' => $userId,
            'release_id' => $release->id,
            'app' => $release->app,
            'platform' => $release->platform,
            'version' => $release->version,
            'via' => $via,
            'ip' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 490),
        ]);
    }

    protected function casts(): array
    {
        return ['platform' => Platform::class];
    }
}
