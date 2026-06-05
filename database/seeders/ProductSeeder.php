<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = DB::table('categories')->pluck('id', 'category_name');

        $products = [
            [
                'id' => Str::uuid(),
                'name' => 'Kakap Asam Manis',
                'description' => 'Ikan kakap goreng yang dipadu dengan saus asam manis khas, menghadirkan cita rasa lezat yang sempurna. Disajikan dengan pelengkap yang menambah kenikmatan di setiap suapan.',
                'image' => 'products/07d5eb3d-8cfd-4e31-9f74-1a38f1fb9316.webp',
                'price' => 48000,
                'total_price' => 48000,
                'discount' => 0,
                'is_serving_temperature_on' => 1, // punya pilihan hot/iced
                'is_stock_available' => 0,
                'is_extra_active' => 1,
                'stock' => 20,
                'min_stock' => 5,
                'category_id' => $categories['Course'] ?? null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => Str::uuid(),
                'name' => 'Chicken Steak',
                'description' => 'Potongan ayam lembut yang dipanggang sempurna,
disajikan dengan saus spesial yang kaya rasa, ditemani
kentang goreng renyah dan sayuran segar.',
                'image' => 'products/d9e79b5b-fd02-40fa-a16d-bf8d828c1d3b.webp',
                'price' => 95000,
                'total_price' => 95000,
                'discount' => 0,
                'is_serving_temperature_on' => 1, // punya pilihan hot/iced
                'is_stock_available' => 0,
                'is_extra_active' => 0,
                'stock' => 20,
                'min_stock' => 5,
                'category_id' => $categories['Course'] ?? null,
                'created_at' => now(),
                'updated_at' => now(),
            ],


        ];

        DB::table('products')->insert($products);
    }
}
