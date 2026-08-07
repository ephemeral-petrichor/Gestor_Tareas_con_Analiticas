import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-tech-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width: 900px; margin: 20px auto; padding: 20px; font-family: Arial;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #eee; padding-bottom: 10px;">
        <h2>Panel de Técnico - Recepción y Gestión</h2>
        <button (click)="logout()" style="padding: 8px 15px; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer;">Cerrar Sesión</button>
      </div>

      <!-- Formulario de Recepción -->
      <div style="margin-top: 20px; background: #f9f9f9; padding: 20px; border-radius: 8px;">
        <h3>Registrar Nuevo Equipo (Recepción)</h3>
        <form (ngSubmit)="createTicket()">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 10px;">
            <div>
              <label>Dispositivo (ej. PS3):</label><br>
              <input type="text" [(ngModel)]="newTicket.device_name" name="device_name" required style="width: 100%; padding: 8px;">
            </div>
            <div>
              <label>Nombre del Dueño:</label><br>
              <input type="text" [(ngModel)]="newTicket.owner_name" name="owner_name" required style="width: 100%; padding: 8px;">
            </div>
          </div>
          <div style="margin-bottom: 10px;">
            <label>Problema reportado:</label><br>
            <input type="text" [(ngModel)]="newTicket.problem" name="problem" required style="width: 100%; padding: 8px;">
          </div>
          <div style="margin-bottom: 10px;">
            <label>Descripción física:</label><br>
            <textarea [(ngModel)]="newTicket.description" name="description" style="width: 100%; padding: 8px;"></textarea>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 10px;">
            <div>
              <label>Costo de Revisión ($):</label><br>
              <input type="number" [(ngModel)]="newTicket.review_fee" name="review_fee" required style="width: 100%; padding: 8px;">
            </div>
            <div>
              <label>Fecha Estimada de Entrega:</label><br>
              <input type="date" [(ngModel)]="newTicket.estimated_delivery_date" name="estimated_delivery_date" required style="width: 100%; padding: 8px;">
            </div>
          </div>
          <button type="submit" style="padding: 10px 20px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer;">Guardar y Generar Folio (C#)</button>
        </form>
        <div *ngIf="successMessage" style="color: green; margin-top: 10px;">{{ successMessage }}</div>
      </div>

      <!-- Listado de Tickets -->
      <div style="margin-top: 30px;">
        <h3>Tickets Registrados</h3>
        <div *ngFor="let t of tickets" style="background: #fff; border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; border-radius: 6px;">
          <div style="display: flex; justify-content: space-between;">
            <strong>Folio: {{ t.folio }}</strong>
            <span style="background: #e2e8f0; padding: 3px 8px; border-radius: 4px;">{{ t.status }}</span>
          </div>
          <p><strong>Dispositivo:</strong> {{ t.device_name }} | <strong>Dueño:</strong> {{ t.owner_name }} | <strong>Problema:</strong> {{ t.problem }}</p>
          <p><strong>Progreso:</strong> {{ t.progress_percentage }}% | <strong>Días restantes:</strong> {{ t.days_remaining }}</p>

          <!-- Formulario de Actualización -->
          <div style="background: #f1f5f9; padding: 10px; margin-top: 10px; border-radius: 4px;">
            <h4>Actualizar Estado / Costos</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 8px;">
              <input type="text" [(ngModel)]="t.diagnosis" placeholder="Diagnóstico">
              <input type="text" [(ngModel)]="t.materials" placeholder="Materiales">
              <input type="number" [(ngModel)]="t.extra_cost" placeholder="Costo extra">
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr 100px; gap: 10px; align-items: center;">
              <select [(ngModel)]="t.status" style="padding: 6px;">
                <option value="received">Recibido</option>
                <option value="diagnosing">Diagnosticando</option>
                <option value="repairing">Reparando</option>
                <option value="ready">Listo</option>
                <option value="delivered">Entregado</option>
              </select>
              <input type="number" [(ngModel)]="t.progress_percentage" min="0" max="100" placeholder="% Progreso" style="padding: 6px;">
              <button (click)="updateTicket(t)" style="background: #007bff; color: white; border: none; padding: 6px; cursor: pointer;">Guardar</button>
            </div>
          </div>

          <!-- Bitácora -->
          <div style="margin-top: 10px;">
            <h5>Bitácora de Actualizaciones</h5>
            <div *ngFor="let update of t.updates" style="font-size: 13px; color: #555; border-left: 3px solid #007bff; padding-left: 8px; margin-bottom: 5px;">
              [{{ update.created_at | date:'short' }}] {{ update.message }}
            </div>
            <div style="display: flex; gap: 10px; margin-top: 5px;">
              <input type="text" [(ngModel)]="t.newUpdateMessage" placeholder="Escribe un mensaje para la bitácora..." style="flex: 1; padding: 6px;">
              <button (click)="addUpdate(t)" style="background: #17a2b8; color: white; border: none; padding: 6px 12px; cursor: pointer;">Publicar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TechDashboardComponent implements OnInit {
  tickets: any[] = [];
  newTicket = {
    device_name: '',
    owner_name: '',
    problem: '',
    description: '',
    review_fee: 0,
    estimated_delivery_date: ''
  };
  successMessage = '';

  constructor(private authService: AuthService, private ticketService: TicketService, private router: Router) {}

  ngOnInit() {
    this.loadTickets();
  }

  loadTickets() {
    this.ticketService.getTechTickets().subscribe((res: any) => {
      this.tickets = res.map((t: any) => ({ ...t, newUpdateMessage: '' }));
    });
  }

  createTicket() {
    this.ticketService.createTicket(this.newTicket).subscribe({
      next: (res: any) => {
        this.successMessage = `Equipo registrado con éxito. Folio generado: ${res.ticket.folio}`;
        this.newTicket = { device_name: '', owner_name: '', problem: '', description: '', review_fee: 0, estimated_delivery_date: '' };
        this.loadTickets();
      },
      error: (err) => {
        alert(err.error.message || 'Error al registrar ticket');
      }
    });
  }

  updateTicket(t: any) {
    this.ticketService.updateTicket(t.id, {
      diagnosis: t.diagnosis,
      materials: t.materials,
      extra_cost: t.extra_cost,
      progress_percentage: t.progress_percentage,
      status: t.status
    }).subscribe(() => {
      alert('Ticket actualizado correctamente');
      this.loadTickets();
    });
  }

  addUpdate(t: any) {
    if (!t.newUpdateMessage) return;
    this.ticketService.addTicketUpdate(t.id, t.newUpdateMessage).subscribe(() => {
      t.newUpdateMessage = '';
      this.loadTickets();
    });
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
