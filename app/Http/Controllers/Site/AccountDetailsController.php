<?php

namespace App\Http\Controllers\Site;

use App\Concerns\ProfileValidationRules;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The shop and phone number, which Google does not tell us. Both are optional.
 */
class AccountDetailsController extends Controller
{
    use ProfileValidationRules;

    public function edit(Request $request): Response
    {
        return Inertia::render('auth/details', ['next' => $request->session()->get('url.intended', route('account'))]);
    }

    public function update(Request $request, #[CurrentUser] User $user): RedirectResponse
    {
        $user->update($request->validate(...$this->shopRules(phone: false)));

        return redirect()->intended(route('account'));
    }
}
