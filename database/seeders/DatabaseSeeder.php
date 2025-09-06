<?php

namespace Database\Seeders;

// use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;


class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $users = [
            [
                'id' => Str::uuid(),
                'name' => 'admin',
                'username' => 'admin',
                'password' => Hash::make('admin'),
                'role' => 'admin',
                'department' => 'manager',
            ],
            [
                'id' => Str::uuid(),
                'name' => 'staff',
                'username' => 'staff',
                'password' => Hash::make('staff'),
                'role' => 'staff',
                'department' => 'kasir',
            ],
            [
                'id' => Str::uuid(),
                'name' => 'staff1',
                'username' => 'staff1',
                'password' => Hash::make('staff1'),
                'role' => 'staff',
                'department' => 'kasir',
            ],

        ];

        DB::table('users')->insert($users);

        $categories = [
            ['id' => Str::uuid(), 'category_name' => 'Coffee', 'created_at' => now(), 'updated_at' => now()],
            ['id' => Str::uuid(), 'category_name' => 'Non-Coffee', 'created_at' => now(), 'updated_at' => now()],
            ['id' => Str::uuid(), 'category_name' => 'Milk', 'created_at' => now(), 'updated_at' => now()],
            ['id' => Str::uuid(), 'category_name' => 'Breakfast', 'created_at' => now(), 'updated_at' => now()],
            ['id' => Str::uuid(), 'category_name' => 'Signature', 'created_at' => now(), 'updated_at' => now()],
        ];

        DB::table('categories')->insert($categories);



        $this->call([
            ProductSeeder::class,
        ]);
    }
}
