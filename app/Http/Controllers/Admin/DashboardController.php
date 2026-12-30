<?php

namespace App\Http\Controllers\Admin;

use App\Enums\EnquiryService;
use App\Enums\EnquiryStatus;
use App\Enums\LicenceStatus;
use App\Http\Controllers\Controller;
use App\Models\Download;
use App\Models\Licence;
use App\Models\MailSetting;
use App\Models\ProjectEnquiry;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Show where the team stands with its enquiries.
     */
    public function __invoke(): Response
    {
        $byService = ProjectEnquiry::query()->toBase()
            ->selectRaw('service, count(*) as total')
            ->groupBy('service')
            ->pluck('total', 'service');

        return Inertia::render('dashboard', [
            'stats' => [
                'new' => ProjectEnquiry::where('status', EnquiryStatus::New)->count(),
                'open' => ProjectEnquiry::where('status', EnquiryStatus::Open)->count(),
                'last30Days' => ProjectEnquiry::where('created_at', '>=', now()->subDays(30))->count(),
                'previous30Days' => ProjectEnquiry::where('created_at', '>=', now()->subDays(60))
                    ->where('created_at', '<', now()->subDays(30))
                    ->count(),
                'total' => ProjectEnquiry::count(),
            ],
            'apps' => [
                'customers' => User::where('is_admin', false)->count(),
                'downloads' => Download::where('created_at', '>=', now()->subDays(30))->count(),
                'trials' => Licence::query()->tap(fn ($query) => Licence::whereStatus($query, LicenceStatus::Trial))->count(),
                'active' => Licence::query()->tap(fn ($query) => Licence::whereStatus($query, LicenceStatus::Active))->count(),
            ],
            'services' => collect(EnquiryService::cases())
                ->map(fn (EnquiryService $service) => [
                    'label' => $service->label(),
                    'total' => (int) ($byService[$service->value] ?? 0),
                ])
                ->sortByDesc('total')
                ->values(),
            'recent' => ProjectEnquiry::latest()->latest('id')->limit(6)->get(),
            'failedEmails' => ProjectEnquiry::whereNotNull('mail_error')->count(),
            'email' => MailSetting::current()?->only(['from_address', 'notify_address', 'tested_at']),
        ]);
    }
}
