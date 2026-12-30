<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Download;
use Inertia\Inertia;
use Inertia\Response;

class DownloadController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('downloads', [
            'downloads' => Download::with('user:id,name,email,phone,company')->latest('id')->paginate(25),
            'stats' => [
                'today' => Download::where('created_at', '>=', today())->count(),
                'last30Days' => Download::where('created_at', '>=', now()->subDays(30))->count(),
                'windows' => Download::where('platform', 'windows')->count(),
                'linux' => Download::where('platform', 'linux')->count(),
            ],
        ]);
    }
}
