<?php

namespace App\Http\Controllers\Admin;

use App\Concerns\PasswordValidationRules;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    use PasswordValidationRules;

    public function index(Request $request): Response
    {
        $search = $request->string('search')->trim()->value();

        return Inertia::render('customers/index', [
            'customers' => User::where('is_admin', false)
                ->when($search !== '', fn ($query) => $query->whereAny(['name', 'email', 'phone', 'company'], 'like', "%{$search}%"))
                ->with('licences:id,user_id,app,kind,started_at,expires_at,blocked_at')
                ->withCount('downloads')
                ->latest('id')
                ->paginate(20)
                ->withQueryString(),
            'filters' => ['search' => $search],
        ]);
    }

    public function show(User $customer): Response
    {
        return Inertia::render('customers/show', [
            'customer' => $customer->load('licences')->only(['id', 'name', 'email', 'phone', 'company', 'email_verified_at', 'created_at', 'has_password', 'licences']) + ['google' => $customer->google_id !== null],
            'downloads' => $customer->downloads()->latest('id')->limit(50)->get(),
        ]);
    }

    /**
     * A new password for the website, for a customer who is locked out. Only customers: the
     * team changes its own passwords.
     */
    public function password(Request $request, User $customer): RedirectResponse
    {
        abort_if($customer->is_admin, 404);

        $customer->changePassword($request->validate(['password' => $this->passwordRules(customer: true, confirmed: false)])['password']);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Password changed. Now send it to the customer.']);

        return back();
    }
}
