<?php

namespace App\Console\Commands;

use App\Support\LicenceSigner;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('licences:key')]
#[Description('Make the key that signs desktop app licences, or show its public half')]
class LicenceKey extends Command
{
    public function handle(): int
    {
        if (! is_file(LicenceSigner::path())) {
            LicenceSigner::create();
            $this->components->info('Saved '.LicenceSigner::path().'. Keep a copy of it somewhere safe.');
        }

        $this->components->twoColumnDetail('Public key, built into the apps', LicenceSigner::publicKey());

        return self::SUCCESS;
    }
}
