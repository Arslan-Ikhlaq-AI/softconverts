<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('project_enquiries', function (Blueprint $table) {
            $table->string('status')->default('new')->index();
            $table->timestamp('notified_at')->nullable();
            $table->timestamp('confirmed_at')->nullable();
            $table->text('mail_error')->nullable();
        });

        Schema::create('enquiry_replies', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_enquiry_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->text('body');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('enquiry_replies');

        Schema::table('project_enquiries', function (Blueprint $table) {
            $table->dropIndex(['status']);
            $table->dropColumn(['status', 'notified_at', 'confirmed_at', 'mail_error']);
        });
    }
};
