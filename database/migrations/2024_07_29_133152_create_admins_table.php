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
        Schema::create('admins', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('avatar')->nullable();
            $table->string('email', 191)->unique();
            $table->string('country_code', 191)->nullable();
            $table->string('phone_code', 191)->nullable();
            $table->string('phone')->nullable()->unique();
            $table->string('password'); 
            $table->date('dob')->nullable();
            $table->tinyInteger('gender')->nullable()->comment("'male', 'female', 'other'");
            $table->tinyInteger('role')->nullable()->comment('1=>admin ', '2=>sun admin');

            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('country')->nullable()->default('India');
            $table->string('pincode', 12)->nullable();
            $table->string('latitude')->nullable();
            $table->string('longitude')->nullable();
            $table->string('timezone')->nullable()->default('Asia/Kolkata');

            // Status
            $table->boolean('status')->default(true);
            $table->boolean('is_online')->default(false);

            // Security & Tracking
            $table->string('password_reset_token')->nullable();
            $table->timestamp('password_reset_token_expiry')->nullable();
            $table->timestamp('last_login_at')->nullable();
            $table->string('last_login_ip')->nullable();
            $table->string('last_login_user_agent')->nullable();
            $table->integer('login_count')->default(0);

            // Email Verification
            $table->timestamp('email_verified_at')->nullable();
            $table->string('email_verification_token')->nullable();

            // Timestamps
            $table->rememberToken();
            $table->timestamps();
            $table->softDeletes();

            // Indexes
            $table->index('email');
            $table->index('last_login_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('admins');
    }
};
