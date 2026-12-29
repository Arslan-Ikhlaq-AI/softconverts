<?php

namespace App\Models;

use App\Enums\LicenceKind;
use App\Enums\LicenceStatus;
use App\Support\SiteContent;
use Carbon\CarbonInterface;
use Database\Factories\LicenceFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * The right to use one desktop app. A trial becomes a full licence without changing its key.
 *
 * @property int $id
 * @property int|null $user_id
 * @property string $app
 * @property LicenceKind $kind
 * @property string $key
 * @property int $max_devices
 * @property int|null $trial_days
 * @property CarbonInterface|null $started_at
 * @property CarbonInterface|null $expires_at
 * @property CarbonInterface|null $blocked_at
 * @property string|null $shop_name
 * @property int|null $amount
 * @property CarbonInterface|null $paid_at
 * @property LicenceStatus $status
 * @property string $app_name
 */
#[Fillable(['user_id', 'app', 'kind', 'max_devices', 'trial_days', 'started_at', 'expires_at', 'blocked_at', 'shop_name', 'amount', 'paid_at', 'note'])]
#[Hidden(['key', 'key_hash'])]
class Licence extends Model
{
    /** @use HasFactory<LicenceFactory> */
    use HasFactory;

    protected $attributes = ['max_devices' => 1];

    protected $appends = ['status', 'app_name'];

    protected static function booted(): void
    {
        static::creating(function (Licence $licence): void {
            $key = self::makeKey();
            $licence->key = $key;
            $licence->setAttribute('key_hash', self::hash($key));
            $licence->setAttribute('key_end', substr($key, -4));
        });
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return HasMany<LicenceDevice, $this>
     */
    public function devices(): HasMany
    {
        return $this->hasMany(LicenceDevice::class);
    }

    /**
     * The licence of this customer for an app. The first download gives a trial.
     */
    public static function trialFor(User $user, string $app): self
    {
        return self::where('user_id', $user->id)->where('app', $app)->orderBy('kind')->oldest('id')->first()
            ?? self::create([
                'user_id' => $user->id,
                'app' => $app,
                'kind' => LicenceKind::Trial,
                'trial_days' => SiteContent::app($app)['trial_days'] ?? 7,
            ]);
    }

    public static function findByKey(string $key): ?self
    {
        return self::where('key_hash', self::hash($key))->first();
    }

    /**
     * The same key however it was typed: small letters, spaces or no dashes.
     */
    private static function hash(string $key): string
    {
        return hash('sha256', (string) preg_replace('/[^A-Z0-9]/', '', strtoupper($key)));
    }

    /**
     * Such as SC-7K4M-92QX-HP3T-W6RD, without letters and digits that look alike.
     */
    private static function makeKey(): string
    {
        $letters = '2346789ABCDEFGHJKMNPQRTUVWXYZ';
        $key = 'SC';

        for ($i = 0; $i < 16; $i++) {
            $key .= ($i % 4 === 0 ? '-' : '').$letters[random_int(0, strlen($letters) - 1)];
        }

        return $key;
    }

    /**
     * @param  Builder<self>  $query
     */
    public static function whereStatus(Builder $query, LicenceStatus $status): void
    {
        if ($status === LicenceStatus::Blocked) {
            $query->whereNotNull('blocked_at');

            return;
        }

        $query->whereNull('blocked_at');

        match ($status) {
            LicenceStatus::Expired => $query->where('expires_at', '<=', now()),
            LicenceStatus::Unused => $query->where('kind', LicenceKind::Trial)->whereNull('started_at'),
            LicenceStatus::Trial => $query->where('kind', LicenceKind::Trial)->whereNotNull('started_at')->where('expires_at', '>', now()),
            LicenceStatus::Active => $query->where('kind', LicenceKind::Full)
                ->where(fn ($query) => $query->whereNull('expires_at')->orWhere('expires_at', '>', now())),
        };
    }

    /**
     * @return Attribute<LicenceStatus, never>
     */
    protected function status(): Attribute
    {
        return Attribute::get($this->currentStatus(...));
    }

    private function currentStatus(): LicenceStatus
    {
        return match (true) {
            $this->blocked_at !== null => LicenceStatus::Blocked,
            $this->expires_at?->isPast() === true => LicenceStatus::Expired,
            $this->kind === LicenceKind::Full => LicenceStatus::Active,
            $this->started_at === null => LicenceStatus::Unused,
            default => LicenceStatus::Trial,
        };
    }

    /**
     * @return Attribute<string, never>
     */
    protected function appName(): Attribute
    {
        return Attribute::get(fn (): string => SiteContent::app($this->app)['name'] ?? $this->app);
    }

    protected function casts(): array
    {
        return [
            'kind' => LicenceKind::class,
            'key' => 'encrypted',
            'started_at' => 'datetime',
            'expires_at' => 'datetime',
            'blocked_at' => 'datetime',
            'paid_at' => 'datetime',
        ];
    }
}
