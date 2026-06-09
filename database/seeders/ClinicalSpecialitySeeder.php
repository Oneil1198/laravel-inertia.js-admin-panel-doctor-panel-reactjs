<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Carbon;

class ClinicalSpecialitySeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        $specialities = [
            'Prosthodontist',
            'Orthodontist',
            'General Surgeon',
            'General Physician',
            'Cardiologist',
            'Dermatologist',
            'Gynecologist',
            'Orthopedic Surgeon',
            'Pediatrician',
            'Neurologist',
            'Psychiatrist',
            'Ophthalmologist',
            'ENT Specialist',
            'Pulmonologist',
            'Gastroenterologist',
            'Endocrinologist',
            'Nephrologist',
            'Oncologist',
            'Urologist',
            'Physiotherapist',
            'Dentist',
            'Radiologist',
            'Anesthesiologist',
            'Plastic Surgeon',
        ];

        $records = array_map(fn($title) => [
            'title'      => $title,
            'is_active'  => true,
            'created_at' => $now,
            'updated_at' => $now,
        ], $specialities);

        DB::table('clinical_specialities')->insert($records);

        $this->command->info('ClinicalSpecialitySeeder: ' . count($records) . ' records inserted.');
    }
}
