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
        Schema::create('leave_reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employee_id')->constrained('employees')->onDelete('cascade');
            $table->foreignId('leave_id')->constrained('leaves')->onDelete('cascade');// e.g., 'sick', 'casual', 'annual'
            $table->date('leave_date');
            $table->date('start_work'); // Start date of the leave
            $table->string('leave_type'); 
            // $table->text('reason')->nullable(); // Reason for the leave
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending'); // Status of the leave request
            $table->date('approved_date')->nullable(); // Date when the leave was approved
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('leave_reports');
    }
};
