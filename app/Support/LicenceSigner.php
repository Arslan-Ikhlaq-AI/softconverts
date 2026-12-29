<?php

namespace App\Support;

use RuntimeException;

/**
 * Signs what a desktop app may do, so that the app can trust it without the internet.
 * The private key stays in storage/licence.key; every app has the public half built in.
 */
class LicenceSigner
{
    public static function path(): string
    {
        return config('licences.private_key');
    }

    /**
     * @param  array<string, scalar|null>  $claims
     */
    public static function sign(array $claims): string
    {
        $payload = json_encode($claims, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
        $key = is_file(self::path()) ? openssl_pkey_get_private((string) file_get_contents(self::path())) : false;

        if (! $key || ! openssl_sign($payload, $signature, $key, OPENSSL_ALGO_SHA256)) {
            throw new RuntimeException('The licence key file is missing. Run: php artisan licences:key');
        }

        return self::encode($payload).'.'.self::encode($signature);
    }

    /**
     * Makes the key file and never replaces one: apps in use would stop trusting this server.
     */
    public static function create(): void
    {
        $key = openssl_pkey_new(['private_key_type' => OPENSSL_KEYTYPE_EC, 'curve_name' => 'prime256v1']);

        if (! $key || ! openssl_pkey_export($key, $pem)) {
            throw new RuntimeException('OpenSSL could not make a key.');
        }

        file_put_contents(self::path(), $pem);
        chmod(self::path(), 0600);
    }

    /**
     * The half that goes into the apps, on one line.
     */
    public static function publicKey(): string
    {
        $key = openssl_pkey_get_private((string) file_get_contents(self::path()));
        $details = $key ? openssl_pkey_get_details($key) : false;

        if (! $details) {
            throw new RuntimeException('The licence key file cannot be read.');
        }

        return (string) preg_replace('/-----[A-Z ]+-----|\s/', '', $details['key']);
    }

    private static function encode(string $value): string
    {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }
}
