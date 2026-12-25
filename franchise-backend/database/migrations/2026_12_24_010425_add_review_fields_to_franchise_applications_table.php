<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
   public function up(): void
    {
        Schema::table('franchise_applications', function (Blueprint $table) {
            $table->string('status', 20)
                ->default('pending')
                ->index();

            $table->text('rejection_reason')->nullable();

            $table->timestamp('reviewed_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('franchise_applications', function (Blueprint $table) {
            $table->dropIndex(['status']);

            $table->dropColumn([
                'status',
                'rejection_reason',
                'reviewed_at',
            ]);
        });
    }
};
