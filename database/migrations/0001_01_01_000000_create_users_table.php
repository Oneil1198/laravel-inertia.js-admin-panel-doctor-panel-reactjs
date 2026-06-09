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
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('practice_name')->nullable();
            $table->string('email',191)->unique();
            $table->string('avatar')->nullable();
            $table->string('country_code', 191)->nullable();
            $table->string('phone_code', 191)->nullable();
            $table->string('phone')->nullable()->unique();
            $table->string('password');
            $table->tinyInteger('gender')->nullable()->comment("'male', 'female', 'other'");
            $table->tinyInteger('role')->nullable()->comment('1=>admin ', '2=>sun admin');
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('country')->nullable()->default('India');
            $table->string('pincode', 12)->nullable();
            $table->string('fcm_token')->nullable();
            $table->string('latitude')->nullable();
            $table->string('longitude')->nullable();
            $table->string('how_did_you_find_us')->nullable();
            $table->string('timezone')->nullable()->default('Asia/Kolkata');
            // Status
            $table->boolean('status')->default(true);
            $table->boolean('is_online')->default(false);
            
            // Security & Tracking
            $table->string('password_reset_token')->nullable();
            $table->timestamp('password_reset_token_expiry')->nullable();
            
            // Email Verification
            $table->timestamp('email_verified_at')->nullable();
            $table->string('email_verification_token')->nullable();

            // Timestamps
            $table->rememberToken();
            $table->timestamps();
            $table->softDeletes();
            //
            $table->foreignId('clinical_speciality_id')
                  ->nullable()
                  ->constrained('clinical_specialities')
                  ->nullOnDelete();
 
            $table->foreignId('salutations_id')
                  ->nullable()
                  ->constrained('salutations')
                  ->nullOnDelete();

            // Indexes
            $table->index('email');
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('sessions');
    }
};
