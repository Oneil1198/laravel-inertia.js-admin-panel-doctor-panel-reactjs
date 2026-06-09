<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('support_tickets', function (Blueprint $table) {
            $table->id();
            $table->string('ticket_id')->unique(); // e.g., TCK-0001

            // Polymorphic fields
            $table->unsignedBigInteger('ticketable_id'); 
            $table->unsignedBigInteger('allocate_user_id')->nullable(); 
            $table->string('ticketable_type'); 
            $table->string('type')->nullable();
            $table->string('subject');
            $table->longText('message')->nullable();
            $table->longText('ticket_reply')->nullable();
            $table->enum('status', ['pending', 'solved','rejected'])->default(null);
            $table->timestamps();

            // Optional: Index for faster polymorphic queries
            $table->index(['ticketable_id', 'ticketable_type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('support_tickets');
    }
};
