<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    // Función exclusiva del Admin: Crear cuentas para los Técnicos
    public function createTechnician(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6',
        ]);

        $technician = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'tech', // Forzamos el rol de técnico
        ]);

        return response()->json([
            'message' => 'Cuenta de técnico creada exitosamente',
            'technician' => $technician
        ], 201);
    }
}
