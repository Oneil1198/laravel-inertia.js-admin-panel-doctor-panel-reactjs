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
        Schema::create('sliders', function (Blueprint $table) {
            $table->id();
            $table->string('image')->nullable();
            $table->string('layer1')->nullable();
            $table->string('layer2')->nullable();
            $table->string('layer3')->nullable();
            $table->string('color')->nullable();
            $table->unsignedSmallInteger('order')->default(0);
            $table->boolean('status')->default(true)->comment('0=>inactive, 1=> active');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sliders');
    }
};
