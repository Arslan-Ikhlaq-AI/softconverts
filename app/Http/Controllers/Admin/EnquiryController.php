<?php

namespace App\Http\Controllers\Admin;

use App\Enums\EnquiryStatus;
use App\Http\Controllers\Controller;
use App\Models\MailSetting;
use App\Models\ProjectEnquiry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class EnquiryController extends Controller
{
    /**
     * List the enquiries, newest first.
     */
    public function index(Request $request): Response
    {
        $status = EnquiryStatus::tryFrom($request->string('status')->value());
        $search = $request->string('search')->trim()->value();

        return Inertia::render('enquiries/index', [
            'enquiries' => ProjectEnquiry::query()
                ->when($status, fn ($query) => $query->where('status', $status))
                ->when($search !== '', fn ($query) => $query->whereAny(['name', 'email', 'message'], 'like', "%{$search}%"))
                ->latest()
                ->latest('id')
                ->paginate(20)
                ->withQueryString(),
            'counts' => ProjectEnquiry::query()->toBase()
                ->selectRaw('status, count(*) as total')
                ->groupBy('status')
                ->pluck('total', 'status'),
            'filters' => ['status' => $status, 'search' => $search],
        ]);
    }

    /**
     * Show one enquiry. Opening a new one takes it out of the "new" pile.
     */
    public function show(ProjectEnquiry $enquiry): Response
    {
        if ($enquiry->status === EnquiryStatus::New) {
            $enquiry->update(['status' => EnquiryStatus::Open]);
        }

        return Inertia::render('enquiries/show', [
            'enquiry' => $enquiry->load('replies.user:id,name'),
            'emailReady' => MailSetting::query()->exists(),
        ]);
    }

    /**
     * Change the status of an enquiry.
     */
    public function update(Request $request, ProjectEnquiry $enquiry): RedirectResponse
    {
        $enquiry->update($request->validate([
            'status' => ['required', Rule::enum(EnquiryStatus::class)->except([EnquiryStatus::New])],
        ]));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Status updated.']);

        return back();
    }

    /**
     * Delete an enquiry and its replies.
     */
    public function destroy(ProjectEnquiry $enquiry): RedirectResponse
    {
        $enquiry->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Enquiry deleted.']);

        return to_route('enquiries.index');
    }
}
