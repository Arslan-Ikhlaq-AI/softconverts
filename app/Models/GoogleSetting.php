<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Model;
use Laravel\Socialite\Contracts\Provider;
use Laravel\Socialite\Facades\Socialite;

/**
 * What Google gave us so that customers can log in with it. There is at most one row.
 *
 * @property int $id
 * @property string $client_id
 * @property string $client_secret
 */
#[Fillable(['client_id', 'client_secret'])]
#[Hidden(['client_secret'])]
class GoogleSetting extends Model
{
    public static function current(): ?self
    {
        return self::query()->first();
    }

    public function provider(): Provider
    {
        config(['services.google' => [
            'client_id' => $this->client_id,
            'client_secret' => $this->client_secret,
            'redirect' => route('google.callback'),
        ]]);

        return Socialite::driver('google');
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['client_secret' => 'encrypted'];
    }
}
