<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;

// Rutas publicas de autenticación
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Rutas protegidas por Sanctum
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Rutas exclusivas del Administrador
    Route::middleware('role:admin')->group(function () {
        Route::post('/admin/technicians', [AdminController::class, 'createTechnician']);
    });

    // Rutas exclusivas para Técnicos
    Route::middleware('role:tech')->group(function () {
        Route::post('/tickets', [\App\Http\Controllers\TicketController::class, 'store']);
        Route::put('/tickets/{id}', [\App\Http\Controllers\TicketController::class, 'update']);
        Route::post('/tickets/{id}/updates', [\App\Http\Controllers\TicketController::class, 'addUpdate']);
        Route::get('/tech/tickets', [\App\Http\Controllers\TicketController::class, 'index']);
    });

    // Rutas exclusivas para Clientes
    Route::middleware('role:client')->group(function () {
        Route::post('/client/link-folio', [\App\Http\Controllers\TicketController::class, 'linkFolio']);
        Route::get('/client/tickets', [\App\Http\Controllers\TicketController::class, 'clientTickets']);
    });
});
