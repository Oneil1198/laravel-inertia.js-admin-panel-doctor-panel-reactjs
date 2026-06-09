<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Carbon;

class SalutationSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        $salutations = [
            'Dr.',
            'Mr.',
            'Mrs.',
            'Miss',
            'M/S',
        ];

        $records = array_map(fn($title) => [
            'title'      => $title,
            'is_active'  => true,
            'created_at' => $now,
            'updated_at' => $now,
        ], $salutations);

        DB::table('salutations')->insert($records);

        $this->command->info('SalutationSeeder: ' . count($records) . ' records inserted.');
    }
}
