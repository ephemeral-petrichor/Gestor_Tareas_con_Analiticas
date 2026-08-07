<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Administrador Principal',
            'email' => 'admin@tickets.com',
            'password' => Hash::make('password123'), // Contraseña segura por defecto
            'role' => 'admin',                       // Rol de administrador
        ]);
    }
}