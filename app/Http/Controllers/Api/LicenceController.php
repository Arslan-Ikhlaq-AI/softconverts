<?php

namespace App\Http\Controllers\Api;

use App\Enums\LicenceKind;
use App\Enums\LicenceStatus;
use App\Enums\Platform;
use App\Http\Controllers\Controller;
use App\Models\Licence;
use App\Models\LicenceDevice;
use App\Models\Release;
use App\Support\LicenceSigner;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

/**
 * What the desktop apps call. They send the key and an anonymous number for the computer,
 * the name of the shop and the app version. Nothing the shop records ever comes here.
 */
class LicenceController extends Controller
{
    /**
     * Uses a key on a computer for the first time, or again.
     */
    public function activate(Request $request): JsonResponse
    {
        return $this->answer($request, register: true);
    }

    /**
     * Asks whether the licence changed: paid, extended, blocked or moved to another computer.
     */
    public function check(Request $request): JsonResponse
    {
        return $this->answer($request, register: false);
    }

    private function answer(Request $request, bool $register): JsonResponse
    {
        $input = $request->validate([
            'app' => ['required', 'string', 'max:100'],
            'key' => ['required', 'string', 'max:60'],
            'device_id' => ['required', 'string', 'regex:/^[a-f0-9]{64}$/'],
            'device_name' => ['nullable', 'string', 'max:255'],
            'platform' => ['required', Rule::enum(Platform::class)],
            'app_version' => ['nullable', 'string', 'max:40'],
            'shop_name' => ['nullable', 'string', 'max:255'],
        ]);

        return DB::transaction(function () use ($request, $input, $register): JsonResponse {
            $licence = Licence::findByKey($input['key']);

            if (! $licence || $licence->app !== $input['app']) {
                return $this->refuse('unknown', 'This licence key is not correct. Check each letter and try again.');
            }

            // Two computers at the same moment must not both take the last place
            $licence = Licence::whereKey($licence->id)->lockForUpdate()->firstOrFail();

            if ($licence->status === LicenceStatus::Blocked) {
                return $this->refuse('blocked', 'This licence has been stopped. Please contact SoftConverts.');
            }

            if ($licence->status === LicenceStatus::Expired) {
                return $this->refuse('expired', $licence->kind === LicenceKind::Trial
                    ? 'The free trial has ended. Contact SoftConverts to buy the full licence.'
                    : 'This licence has ended. Contact SoftConverts to renew it.');
            }

            $device = $licence->devices()->where('device_id', $input['device_id'])->first();
            $known = $device !== null && $device->released_at === null;

            if (! $known) {
                if (! $register) {
                    return $this->refuse('released', 'This licence is no longer used on this computer. Enter the key again to use it here.');
                }

                if ($licence->devices()->whereNull('released_at')->count() >= $licence->max_devices) {
                    return $this->refuse('in_use', 'This key is already used on another computer. Contact SoftConverts to move it here.');
                }

                if ($licence->kind === LicenceKind::Trial && LicenceDevice::where('device_id', $input['device_id'])
                    ->where('licence_id', '!=', $licence->id)
                    ->whereHas('licence', fn ($query) => $query->where('app', $licence->app)->where('kind', LicenceKind::Trial))
                    ->exists()) {
                    return $this->refuse('trial_used', 'The free trial has already been used on this computer. Contact SoftConverts to buy the full licence.');
                }
            }

            $licence->devices()->updateOrCreate(['device_id' => $input['device_id']], [
                'name' => $input['device_name'] ?? null,
                'platform' => $input['platform'],
                'app_version' => $input['app_version'] ?? null,
                'ip' => $request->ip(),
                'last_seen_at' => now(),
                'released_at' => null,
            ]);

            if ($licence->started_at === null) {
                $licence->started_at = now();

                if ($licence->kind === LicenceKind::Trial) {
                    $licence->expires_at = now()->addDays($licence->trial_days ?? 7);
                }
            }

            if (filled($input['shop_name'] ?? null)) {
                $licence->shop_name = $input['shop_name'];
            }

            $licence->save();

            $latest = Release::latestFor($licence->app, Platform::from($input['platform']));

            return response()->json([
                'licence' => LicenceSigner::sign([
                    'app' => $licence->app,
                    'id' => $licence->id,
                    'kind' => $licence->kind->value,
                    'device' => $input['device_id'],
                    'customer' => $licence->user?->name,
                    'issued' => now()->getTimestamp(),
                    'expires' => $licence->expires_at?->getTimestamp(),
                ]),
                'latest_version' => $latest?->version,
            ]);
        });
    }

    private function refuse(string $code, string $message): JsonResponse
    {
        return response()->json(['code' => $code, 'message' => $message], 403);
    }
}
