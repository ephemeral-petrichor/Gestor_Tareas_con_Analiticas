<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use App\Models\TicketUpdate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Carbon\Carbon;

class TicketController extends Controller
{
    // 1. EL TECNICO REGISTRA UN NUEVO EQUIPO
    public function store(Request $request)
    {
        $request->validate([
            'device_name' => 'required|string|max:255',
            'owner_name' => 'required|string|max:255',
            'problem' => 'required|string|max:255',
            'description' => 'nullable|string',
            'review_fee' => 'required|numeric|min:0',
            'estimated_delivery_date' => 'required|date|after_or_equal:today',
        ]);

        // ==========================================
        // COMUNICACIÓN CON EL MICROSERVICIO EN C#
        // ==========================================
        // Aquí consumimos la API del microservicio C# para que genere el folio único
        // y nos devuelva los días restantes calculados.
        $folio = 'FOLIO-DEFAULT'; // Valor de respaldo por si el microservicio no responde
        
        try {
            // Suponiendo que el microservicio en C# corre en el puerto 5000 (o la URL configurada en .env)
            $csharpServiceUrl = env('CSHARP_SERVICE_URL', 'http://localhost:5266/api/folio');
            
            $response = Http::post($csharpServiceUrl, [
                'estimated_delivery_date' => $request->estimated_delivery_date
            ]);

            if ($response->successful()) {
                $data = $response->json();
                $folio = $data['folio'] ?? $folio;
            }
        } catch (\Exception $e) {
            // Si el microservicio C# no está encendido aún, generamos un folio temporal basado en timestamp para no bloquear la prueba
            $folio = 'TICK-' . strtoupper(uniqid());
        }

        // Creamos el ticket asignando al técnico autenticado
        $ticket = Ticket::create([
            'folio' => $folio,
            'technician_id' => $request->user()->id,
            'device_name' => $request->device_name,
            'owner_name' => $request->owner_name,
            'problem' => $request->problem,
            'description' => $request->description,
            'review_fee' => $request->review_fee,
            'estimated_delivery_date' => $request->estimated_delivery_date,
            'status' => 'received',
            'progress_percentage' => 0,
        ]);

        return response()->json([
            'message' => 'Equipo registrado exitosamente en recepción',
            'ticket' => $ticket
        ], 201);
    }

    // 2. EL TECNICO ACTUALIZA EL ESTADO, DIAGNÓSTICO, MATERIALES Y COSTOS
    public function update(Request $request, $id)
    {
        $ticket = Ticket::findOrFail($id);

        $request->validate([
            'diagnosis' => 'nullable|string',
            'materials' => 'nullable|string',
            'extra_cost' => 'nullable|numeric|min:0',
            'progress_percentage' => 'nullable|integer|min:0|max:100',
            'status' => 'nullable|in:received,diagnosing,repairing,ready,delivered',
        ]);

        $ticket->update($request->only([
            'diagnosis',
            'materials',
            'extra_cost',
            'progress_percentage',
            'status',
        ]));

        return response()->json([
            'message' => 'Ticket actualizado correctamente',
            'ticket' => $ticket
        ]);
    }

    // 3. EL TÉCNICO PUBLICA UN MENSAJE EN LA BITÁCORA DEL TICKET
    public function addUpdate(Request $request, $id)
    {
        $ticket = Ticket::findOrFail($id);

        $request->validate([
            'message' => 'required|string',
        ]);

        $ticketUpdate = TicketUpdate::create([
            'ticket_id' => $ticket->id,
            'user_id' => $request->user()->id,
            'message' => $request->message,
        ]);

        return response()->json([
            'message' => 'Actualización agregada a la bitácora',
            'update' => $ticketUpdate
        ], 201);
    }

    // 4. EL CLIENTE VINCULA UN FOLIO A SU CUENTA
    public function linkFolio(Request $request)
    {
        $request->validate([
            'folio' => 'required|string|exists:tickets,folio',
        ]);

        $ticket = Ticket::where('folio', $request->folio)->first();

        // Verificamos si el ticket ya tiene un cliente asignado
        if ($ticket->client_id && $ticket->client_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Este folio ya se encuentra vinculado a otra cuenta de cliente.'
            ], 400);
        }

        $ticket->update([
            'client_id' => $request->user()->id
        ]);

        return response()->json([
            'message' => 'Folio vinculado exitosamente a tu cuenta',
            'ticket' => $ticket
        ]);
    }

    // 5. LISTADO DE TICKETS DEL CLIENTE (CON CÁLCULO DE DÍAS RESTANTES)
    public function clientTickets(Request $request)
    {
        $tickets = Ticket::with(['updates.user', 'technician'])
            ->where('client_id', $request->user()->id)
            ->get();

        // Calculamos los días restantes para cada ticket dinámicamente
        $tickets->each(function ($ticket) {
            $deliveryDate = Carbon::parse($ticket->estimated_delivery_date);
            $ticket->days_remaining = max(0, Carbon::now()->startOfDay()->diffInDays($deliveryDate, false));
        });

        return response()->json($tickets);
    }

    // 6. LISTADO GENERAL PARA TÉCNICOS Y ADMINS
    public function index(Request $request)
    {
        $tickets = Ticket::with(['client', 'technician', 'updates.user'])->latest()->get();

        $tickets->each(function ($ticket) {
            $deliveryDate = Carbon::parse($ticket->estimated_delivery_date);
            $ticket->days_remaining = max(0, Carbon::now()->startOfDay()->diffInDays($deliveryDate, false));
        });

        return response()->json($tickets);
    }
}
