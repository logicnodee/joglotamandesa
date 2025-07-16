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
        Schema::create('transactions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nama_pelanggan')->nullable();
            $table->string('kode_transaksi');
            $table->string('nomor_meja')->nullable();
            $table->string('metode_pembayaran')->nullable();
            $table->enum('jenis_pesanan', ['takeaway', 'dinein'])->default('dinein');
            // $table->enum('status', ['pending', 'paid', 'processing', 'complete'])->default('pending');
            $table->decimal('subtotal', 10, 2);
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
