<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $this->rename('stationerydesk', 'soft-stationery');
    }

    public function down(): void
    {
        $this->rename('soft-stationery', 'stationerydesk');
    }

    private function rename(string $from, string $to): void
    {
        foreach (['releases', 'downloads', 'licences'] as $table) {
            DB::table($table)->where('app', $from)->update(['app' => $to]);
        }
    }
};
