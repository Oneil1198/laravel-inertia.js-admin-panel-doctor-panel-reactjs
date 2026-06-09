<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->bigIncrements('id');

            $table->unsignedBigInteger('user_id');

            $table->double('sub_total');
            $table->double('grand_total')->comment('Final payable amount');
            $table->double('tax');
            $table->double('delivery_charges');
            $table->double('discount');

            $table->enum('payment_mode', ['cod', 'online']);
            $table->enum('payment_status', ['pending', 'successful', 'failed']);

            $table->dateTime('created_at')->nullable();
            $table->dateTime('updated_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
