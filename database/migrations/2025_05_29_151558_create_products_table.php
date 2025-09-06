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
        Schema::create('products', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->text('description')->nullable();
            $table->text('image');
            $table->decimal('price', 10, 2);
            $table->decimal('total_price', 10, 2)->nullable();
            $table->tinyInteger('discount')->nullable();
            $table->boolean('is_serving_temperature_on')->default(1);
            $table->boolean('is_stock_available')->default(0);
            // tambahan kolom untuk menambahkan extra produk seperti pilihan beans - secara default false (1) karena hanya beberapa produk yang memiliki ekstra
            $table->boolean('is_extra_active')->default(1);
            $table->integer('stock')->default(5);
            $table->integer('min_stock')->default(5);
            $table->uuid('category_id')->nullable();
            $table->foreign('category_id')
                            ->references('id')
                            ->on('categories');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
