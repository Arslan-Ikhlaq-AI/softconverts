<?php

namespace App\Models;

use App\Enums\EnquiryService;
use App\Enums\EnquiryStatus;
use Carbon\CarbonInterface;
use Database\Factories\ProjectEnquiryFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property EnquiryService $service
 * @property string $message
 * @property EnquiryStatus $status
 * @property CarbonInterface|null $notified_at When the team was emailed about it
 * @property CarbonInterface|null $confirmed_at When the visitor got a confirmation
 * @property string|null $mail_error Why the last of these emails failed
 * @property CarbonInterface|null $created_at
 * @property CarbonInterface|null $updated_at
 */
#[Fillable(['name', 'email', 'service', 'message', 'status'])]
class ProjectEnquiry extends Model
{
    /** @use HasFactory<ProjectEnquiryFactory> */
    use HasFactory;

    /** @var array<string, string> */
    protected $attributes = ['status' => 'new'];

    /** @var list<string> */
    protected $appends = ['service_label'];

    /** @return HasMany<EnquiryReply, $this> */
    public function replies(): HasMany
    {
        return $this->hasMany(EnquiryReply::class);
    }

    /** @return Attribute<string, never> */
    protected function serviceLabel(): Attribute
    {
        return Attribute::get(fn (): string => $this->service->label());
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'service' => EnquiryService::class,
            'status' => EnquiryStatus::class,
            'notified_at' => 'datetime',
            'confirmed_at' => 'datetime',
        ];
    }
}
