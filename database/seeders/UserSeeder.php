<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Carbon;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        $users = [
            // Super Admin
            [
                'name'                       => 'Super Admin',
                'email'                      => 'admin@example.com',
                'avatar'                     => null,
                'country_code'               => 'IN',
                'phone_code'                 => '+91',
                'phone'                      => '9000000001',
                'password'                   => Hash::make('Admin@123'),
                'gender'                     => 1,   // male
                'role'                       => 1,   // admin
                'address'                    => 'Sector 62, Noida',
                'city'                       => 'Noida',
                'state'                      => 'Uttar Pradesh',
                'country'                    => 'India',
                'pincode'                    => '201309',
                'fcm_token'                  => null,
                'latitude'                   => '28.6139',
                'longitude'                  => '77.2090',
                'timezone'                   => 'Asia/Kolkata',
                'status'                     => true,
                'is_online'                  => false,
                'how_did_you_find_us'        =>'Web Search',
                'password_reset_token'       => null,
                'password_reset_token_expiry'=> null,
                'email_verified_at'          => $now,
                'email_verification_token'   => null,
                'remember_token'             => null,
                'created_at'                 => $now,
                'updated_at'                 => $now,
            ],

            
        ];

        DB::table('users')->insert($users);

        $this->command->info('UserSeeder: ' . count($users) . ' records inserted.');
        $this->command->table(
            ['Role', 'Email', 'Password'],
            [
                ['Admin',     'admin@example.com',    'Admin@123'],
               
            ]
        );
    }
}