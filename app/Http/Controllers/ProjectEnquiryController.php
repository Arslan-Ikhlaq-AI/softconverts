<?php

namespace App\Http\Controllers;

use App\Actions\SendEnquiryEmails;
use App\Http\Requests\StoreProjectEnquiryRequest;
use App\Models\ProjectEnquiry;
use Illuminate\Http\RedirectResponse;

use function Illuminate\Support\defer;

class ProjectEnquiryController extends Controller
{
    /**
     * Store an enquiry sent from the website's contact form.
     */
    public function store(StoreProjectEnquiryRequest $request, SendEnquiryEmails $sendEmails): RedirectResponse
    {
        if ($request->isFromBot()) {
            return back();
        }

        $enquiry = ProjectEnquiry::create($request->validated());

        // After the response, so the visitor does not wait for the mail server.
        defer(fn () => $sendEmails($enquiry));

        return back();
    }
}
