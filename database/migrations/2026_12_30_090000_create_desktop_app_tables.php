<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Customers, the desktop apps they download and the keys those apps run on.
     * An app is known by its slug in resources/js/data/content.json.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('phone', 40)->nullable();
            $table->string('company')->nullable();
        });

        Schema::create('releases', function (Blueprint $table) {
            $table->id();
            $table->string('app')->index();
            $table->string('platform');
            $table->string('version', 40);
            $table->string('path');
            $table->string('file_name');
            $table->unsignedBigInteger('size');
            $table->string('sha256', 64);
            $table->timestamps();
            $table->unique(['app', 'platform', 'version']);
        });

        Schema::create('downloads', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('release_id')->nullable()->constrained()->nullOnDelete();
            // Copied, so that the history survives when a release is deleted
            $table->string('app')->index();
            $table->string('platform');
            $table->string('version', 40);
            $table->string('via');
            $table->string('ip', 45)->nullable();
            $table->string('user_agent', 500)->nullable();
            $table->timestamp('created_at')->index();
        });

        Schema::create('licences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('app')->index();
            $table->string('kind');
            $table->text('key');
            $table->string('key_hash', 64)->unique();
            $table->string('key_end', 8);
            $table->unsignedSmallInteger('max_devices')->default(1);
            // Days of a trial, counted from the first time the key is used
            $table->unsignedSmallInteger('trial_days')->nullable();
            $table->timestamp('started_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamp('blocked_at')->nullable();
            $table->string('shop_name')->nullable();
            $table->unsignedInteger('amount')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->text('note')->nullable();
            $table->timestamps();
        });

        Schema::create('licence_devices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('licence_id')->constrained()->cascadeOnDelete();
            $table->string('device_id', 64)->index();
            $table->string('name')->nullable();
            $table->string('platform');
            $table->string('app_version', 40)->nullable();
            $table->string('ip', 45)->nullable();
            $table->timestamp('last_seen_at');
            $table->timestamp('released_at')->nullable();
            $table->timestamps();
            $table->unique(['licence_id', 'device_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('licence_devices');
        Schema::dropIfExists('licences');
        Schema::dropIfExists('downloads');
        Schema::dropIfExists('releases');

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['phone', 'company']);
        });
    }
};
