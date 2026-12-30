<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Database\Factories\MailSettingFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * The SMTP account that the admin panel sends email with. There is at most one row.
 *
 * @property int $id
 * @property string $host
 * @property int $port
 * @property string $encryption Either "ssl" or "tls"
 * @property string $username
 * @property string $password
 * @property string $from_address
 * @property string $from_name
 * @property string $notify_address Where new enquiries are sent
 * @property CarbonInterface|null $tested_at When a test email last went out with these details
 */
#[Fillable(['host', 'port', 'encryption', 'username', 'password', 'from_address', 'from_name', 'notify_address', 'tested_at'])]
#[Hidden(['password'])]
class MailSetting extends Model
{
    /** @use HasFactory<MailSettingFactory> */
    use HasFactory;

    public static function current(): ?self
    {
        return self::query()->first();
    }

    /**
     * Make every email from the application use this account.
     */
    public function apply(): void
    {
        config([
            'mail.default' => 'smtp',
            'mail.mailers.smtp' => [
                'transport' => 'smtp',
                'scheme' => $this->encryption === 'ssl' ? 'smtps' : 'smtp',
                'require_tls' => $this->encryption === 'tls',
                'host' => $this->host,
                'port' => $this->port,
                'username' => $this->username,
                'password' => $this->password,
                'timeout' => 15,
                'local_domain' => config('mail.mailers.smtp.local_domain'),
            ],
            'mail.from' => [
                'address' => $this->from_address,
                'name' => $this->from_name,
            ],
        ]);
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'password' => 'encrypted',
            'tested_at' => 'datetime',
        ];
    }
}
