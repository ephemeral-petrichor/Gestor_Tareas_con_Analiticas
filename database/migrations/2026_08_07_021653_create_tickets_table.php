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
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();
            $table->string('folio')->unique()->nullable();
            $table->foreignId('technician_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('client_id')->nullable()->constrained('users')->onDelete('set null');
            $table->string('device_name');
            $table->string('owner_name');
            $table->string('problem');
            $table->text('description')->nullable();
            $table->text('diagnosis')->nullable();
            $table->text('materials')->nullable();
            $table->integer('progress_percentage')->default(0);
            $table->enum('status', ['received', 'diagnosing', 'repairing', 'ready', 'delivered'])->default('received');
            $table->decimal('review_fee', 8, 2)->default(0.00);
            $table->decimal('extra_cost', 8, 2)->default(0.00);
            $table->date('estimated_delivery_date');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
