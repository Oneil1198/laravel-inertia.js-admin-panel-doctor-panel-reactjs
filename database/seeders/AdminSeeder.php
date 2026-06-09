<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\Admin;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear cache

        // Create Super Admin
        $superAdmin = Admin::firstOrCreate(
            ['email' => 'admin@yopmail.com'],
            [
                'name' => 'Super Admin',
                'avatar' => null,
                'phone_code'=>'91',
                'phone' => '9876543210',
                'password' => Hash::make('Test@123'),
                'dob' => '1985-01-15',
                'gender' => 1, // Male
                'address' => '123 Business Tower, MG Road',
                'city' => 'Delhi',
                'state' => 'Delhi',
                'country' => 'India',
                'pincode' => '110001',
                'latitude' => '28.6139',
                'longitude' => '77.2090',
                'timezone' => 'Asia/Kolkata',
                'status' => true,
                'is_online'=>false,
                'password_reset_token' => null,
                'password_reset_token_expiry' => null,
                'last_login_at' => now(),
                'last_login_ip' => '127.0.0.1',
                'last_login_user_agent' => null,
                'login_count' => 156,
                'email_verified_at' => now(),
                'email_verification_token' => null,
            ]
        );


        $this->command->info('👑 Super Admin: admin@yopmail.com / Test@123');
    }
}
