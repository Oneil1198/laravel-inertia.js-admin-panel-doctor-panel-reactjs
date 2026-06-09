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
        Schema::create('blogs', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug');
            $table->string('image')->nullable();
            $table->string('url')->nullable();
            $table->string('author_name')->nullable();
            $table->text('short_description')->nullable();
            $table->longText('description');
            $table->json('tags')->nullable();
            $table->unsignedBigInteger('created_by');
            $table->string('meta_title')->nullable();
            $table->longText('meta_description')->nullable();
            $table->json('meta_keyword')->nullable();
            $table->boolean('status')->default(true)->comment('0=>inactive, 1=> active');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blogs');
    }
};
