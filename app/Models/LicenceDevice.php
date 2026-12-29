<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A computer that a licence runs on. A released one keeps its row as history and frees its place.
 *
 * @property int $id
 * @property int $licence_id
 * @property string $device_id
 * @property string|null $name
 * @property string $platform
 * @property string|null $app_version
 * @property CarbonInterface $last_seen_at
 * @property CarbonInterface|null $released_at
 */
#[Fillable(['device_id', 'name', 'platform', 'app_version', 'ip', 'last_seen_at', 'released_at'])]
class LicenceDevice extends Model
{
    /**
     * @return BelongsTo<Licence, $this>
     */
    public function licence(): BelongsTo
    {
        return $this->belongsTo(Licence::class);
    }

    protected function casts(): array
    {
        return ['last_seen_at' => 'datetime', 'released_at' => 'datetime'];
    }
}
