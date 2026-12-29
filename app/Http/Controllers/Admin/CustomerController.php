<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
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
            'customer' => $customer->load('licences')->only(['id', 'name', 'email', 'phone', 'company', 'email_verified_at', 'created_at', 'licences']),
            'downloads' => $customer->downloads()->latest('id')->limit(50)->get(),
        ]);
    }
}
