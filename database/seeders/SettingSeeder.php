<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $settings = [
            [
                'id' => Str::uuid(),
                'biaya_layanan' => 2500,
                'pajak_transaksi' => 1.5,
                // 'no_telepon' => "6282337334815",
                // 'open_time' => "09:00",
                // 'close_time' => "22:30",
                // 'whatsapp_reservasi' => "6282337334815",
            ]
            
        ];

        DB::table('settings')->insert($settings);
    }
}
