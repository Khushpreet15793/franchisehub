<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
        public function up(): void
        {
            Schema::create('franchise_sales', function (Blueprint $table) {
                $table->id();

            $table->foreignId('franchise_id')
                ->constrained('franchise_applications')
                ->restrictOnDelete();

            $table->date('sale_date');

            $table->decimal('total_sales', 12, 2)->default(0);

            $table->unsignedInteger('total_customers')->default(0);

            $table->timestamps();

            $table->unique(
                ['franchise_id', 'sale_date'],
                'franchise_sales_franchise_date_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('franchise_sales');
    }
};
