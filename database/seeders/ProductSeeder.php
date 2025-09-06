<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        // Ambil kategori berdasarkan nama
        $categories = DB::table('categories')->pluck('id', 'category_name');

        $products = [
            [
                'id' => Str::uuid(),
                'name' => 'Espresso',
                'description' => 'Espresso shot dengan cita rasa kuat',
                'image' => 'products/espresso.jpg',
                'price' => 15000,
                'total_price' => 15000,
                'discount' => 0,
                'is_serving_temperature_on' => 0, // punya pilihan hot/iced
                'is_stock_available' => 0,
                'is_extra_active' => 1,
                'stock' => 20,
                'min_stock' => 5,
                'category_id' => $categories['Coffee'] ?? null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => Str::uuid(),
                'name' => 'Cappuccino',
                'description' => 'Kopi susu dengan foam lembut',
                'image' => 'products/cappuccino.jpg',
                'price' => 25000,
                'total_price' => 25000,
                'discount' => 0,
                'is_serving_temperature_on' => 0,
                'is_stock_available' => 0,
                'is_extra_active' => 1,
                'stock' => 15,
                'min_stock' => 5,
                'category_id' => $categories['Coffee'] ?? null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => Str::uuid(),
                'name' => 'Matcha Latte',
                'description' => 'Minuman matcha segar dengan susu',
                'image' => 'products/matcha-latte.jpg',
                'price' => 28000,
                'total_price' => 28000,
                'discount' => 0,
                'is_serving_temperature_on' => 0,
                'is_stock_available' => 0,
                'is_extra_active' => 1,
                'stock' => 10,
                'min_stock' => 3,
                'category_id' => $categories['Non-Coffee'] ?? null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => Str::uuid(),
                'name' => 'Croissant',
                'description' => 'Roti croissant butter lembut',
                'image' => 'products/croissant.jpg',
                'price' => 18000,
                'total_price' => 18000,
                'discount' => 0,
                'is_serving_temperature_on' => 1,
                'is_stock_available' => 0,
                'is_extra_active' => 1,
                'stock' => 30,
                'min_stock' => 5,
                'category_id' => $categories['Breakfast'] ?? null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => Str::uuid(),
                'name' => 'Caramel Macchiato',
                'description' => 'Kopi susu dengan sirup caramel',
                'image' => 'products/caramel-macchiato.jpg',
                'price' => 32000,
                'total_price' => 30000, // contoh diskon
                'discount' => 5,
                'is_serving_temperature_on' => 0,
                'is_stock_available' => 0,
                'is_extra_active' => 0, // contoh produk dengan extras
                'stock' => 12,
                'min_stock' => 5,
                'category_id' => $categories['Signature'] ?? null,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        DB::table('products')->insert($products);
    }
}
