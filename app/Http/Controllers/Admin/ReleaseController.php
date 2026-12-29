<?php

namespace App\Http\Controllers\Admin;

use App\Enums\Platform;
use App\Http\Controllers\Controller;
use App\Models\Release;
use App\Support\SiteContent;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ReleaseController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('releases', [
            'releases' => Release::withCount('downloads')->latest('id')->get(),
            'apps' => SiteContent::apps(),
            'maxUpload' => (int) UploadedFile::getMaxFilesize(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $platform = Platform::tryFrom($request->string('platform')->value());

        $input = $request->validate([
            'app' => ['required', Rule::in(SiteContent::slugs('apps'))],
            'platform' => ['required', Rule::enum(Platform::class)],
            'version' => [
                'required', 'regex:/^\d+(\.\d+){1,3}$/',
                Rule::unique(Release::class)->where('app', $request->input('app'))->where('platform', $platform?->value),
            ],
            'file' => ['required', 'file', 'extensions:'.($platform?->extension() ?? 'exe,deb')],
        ], [
            'version.regex' => 'Write the version like 2.1.0.',
            'version.unique' => 'This version is already published for this system.',
            'file.uploaded' => 'The file is larger than this server accepts. Use the command shown below instead.',
        ]);

        Release::publish($input['app'], Platform::from($input['platform']), $input['version'], $input['file']->getRealPath());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Version published.']);

        return back();
    }

    public function destroy(Release $release): RedirectResponse
    {
        Storage::disk('local')->delete($release->path);
        $release->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Version deleted.']);

        return back();
    }
}
