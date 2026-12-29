<?php

namespace App\Console\Commands;

use App\Enums\Platform;
use App\Models\Release;
use App\Support\SiteContent;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

/**
 * For installers that are too large to upload in the admin panel.
 */
#[Signature('apps:release {app : Such as soft-stationery} {version : Such as 2.2.0} {file : The .exe or .deb on this server}')]
#[Description('Publish an installer of a desktop app for download')]
class PublishRelease extends Command
{
    public function handle(): int
    {
        ['app' => $app, 'version' => $version, 'file' => $file] = $this->arguments();
        $platform = match (strtolower(pathinfo((string) $file, PATHINFO_EXTENSION))) {
            'exe' => Platform::Windows,
            'deb' => Platform::Linux,
            default => null,
        };

        if ($platform === null) {
            $this->components->error('Give a .exe file for Windows or a .deb file for Linux.');

            return self::FAILURE;
        }

        $error = match (true) {
            SiteContent::app((string) $app) === null => "There is no app called {$app}.",
            ! is_file((string) $file) => "{$file} was not found.",
            ! preg_match('/^\d+(\.\d+){1,3}$/', (string) $version) => 'Write the version like 2.2.0.',
            Release::where(['app' => $app, 'platform' => $platform, 'version' => $version])->exists() => "Version {$version} is already published for {$platform->label()}.",
            default => null,
        };

        if ($error !== null) {
            $this->components->error($error);

            return self::FAILURE;
        }

        $release = Release::publish((string) $app, $platform, (string) $version, (string) $file);
        $this->components->info("{$release->file_name} can now be downloaded.");

        return self::SUCCESS;
    }
}
