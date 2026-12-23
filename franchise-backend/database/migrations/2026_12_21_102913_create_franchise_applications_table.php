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
        Schema::create('franchise_applications', function (Blueprint $table) {
            $table->id();

            $table->string('email_id');
            $table->string('name');
            $table->string('mobile', 20);
            $table->text('address');

            $table->string('business_name');
            $table->string('site_location');
            $table->string('area_dimensions');
            $table->string('floor');

            $table->string('city');
            $table->string('state');
            $table->string('pincode', 10);

            $table->string('ownership_status');
            $table->string('category');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('franchise_applications');
    }
};
