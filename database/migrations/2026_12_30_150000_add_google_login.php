<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('google_id')->nullable()->unique();
            // False for whoever has only ever used Google: the stored password is then random
            $table->boolean('has_password')->default(true);
        });

        Schema::create('google_settings', function (Blueprint $table) {
            $table->id();
            $table->string('client_id');
            $table->text('client_secret');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('google_settings');

        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['google_id']);
            $table->dropColumn(['google_id', 'has_password']);
        });
    }
};
