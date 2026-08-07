import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  encapsulation: ViewEncapsulation.None, // <-- Agrega esta línea
  template: `
    <div style="max-width: 800px; margin: 20px auto; padding: 20px; font-family: Arial;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #eee; padding-bottom: 10px;">
        <h2>Panel de Seguimiento - Cliente</h2>
        <button (click)="logout()" style="padding: 8px 15px; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer;">Cerrar Sesión</button>
      </div>

      <!-- Vincular Folio -->
      <div style="margin-top: 20px; background: #f9f9f9; padding: 20px; border-radius: 8px;">
        <h3>Vincular Nuevo Folio a mi Cuenta</h3>
        <div style="display: flex; gap: 10px;">
          <input type="text" [(ngModel)]="folioToLink" placeholder="Ingresa tu número de folio (ej. TICK-...)" style="flex: 1; padding: 8px;">
          <button (click)="linkFolio()" style="padding: 8px 20px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer;">Vincular Folio</button>
        </div>
        <div *ngIf="message" style="color: green; margin-top: 10px;">{{ message }}</div>
        <div *ngIf="errorMessage" style="color: red; margin-top: 10px;">{{ errorMessage }}</div>
      </div>

      <!-- Tarjetas de Seguimiento de Equipos -->
      <div style="margin-top: 30px;">
        <h3>Mis Equipos en Reparación</h3>
        <div *ngIf="tickets.length === 0" style="color: #666; text-align: center; padding: 20px;">
          No tienes ningún equipo vinculado actualmente.
        </div>

        <div *ngFor="let t of tickets" style="background: #fff; border: 1px solid #ddd; padding: 20px; margin-bottom: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-bottom: 15px;">
            <h4 style="margin: 0; color: #007bff;">Dispositivo: {{ t.device_name }}</h4>
            <span style="background: #e2e8f0; padding: 4px 10px; border-radius: 4px; font-weight: bold; font-size: 14px;">Folio: {{ t.folio }}</span>
          </div>

          <!-- Barra de Progreso -->
          <div style="margin-bottom: 15px;">
            <div style="display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 5px;">
              <span>Progreso de Reparación</span>
              <span><strong>{{ t.progress_percentage }}%</strong> (Estatus: {{ t.status }})</span>
            </div>
            <div style="width: 100%; background: #e9ecef; border-radius: 4px; height: 16px; overflow: hidden;">
              <div [style.width.%]="t.progress_percentage" style="background: #28a745; height: 100%; transition: width 0.3s ease;"></div>
            </div>
          </div>

          <!-- Detalles -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; background: #f8fafc; padding: 12px; border-radius: 6px; font-size: 14px; margin-bottom: 15px;">
            <div><strong>Problema:</strong> {{ t.problem }}</div>
            <div><strong>Diagnóstico:</strong> {{ t.diagnosis || 'Pendiente de diagnóstico' }}</div>
            <div><strong>Materiales necesarios:</strong> {{ t.materials || 'Ninguno por el momento' }}</div>
            <div><strong>Días restantes para entrega:</strong> <span style="color: #d9534f; font-weight: bold;">{{ t.days_remaining }} días</span></div>
            <div><strong>Costo de Revisión:</strong> $ {{ t.review_fee }}</div>
            <div><strong>Costo Extra:</strong> $ {{ t.extra_cost }}</div>
          </div>

          <!-- Bitácora -->
          <div>
            <h5 style="margin-bottom: 8px;">Bitácora de Actualizaciones del Técnico</h5>
            <div *ngIf="t.updates && t.updates.length === 0" style="font-size: 13px; color: #777; font-style: italic;">
              Aún no hay actualizaciones registradas en la bitácora.
            </div>
            <div *ngFor="let update of t.updates" style="font-size: 13px; background: #f1f5f9; padding: 8px 12px; border-radius: 4px; margin-bottom: 6px; border-left: 3px solid #007bff;">
              <span style="color: #666; font-size: 11px;">[{{ update.created_at | date:'short' }}]</span> {{ update.message }}
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ClientDashboardComponent implements OnInit {
  tickets: any[] = [];
  folioToLink = '';
  message = '';
  errorMessage = '';

  constructor(private authService: AuthService, private ticketService: TicketService, private router: Router) {}

  ngOnInit() {
    this.loadTickets();
  }

  loadTickets() {
    this.ticketService.getClientTickets().subscribe((res: any) => {
      this.tickets = res;
    });
  }

  linkFolio() {
    this.message = '';
    this.errorMessage = '';
    if (!this.folioToLink) return;

    this.ticketService.linkFolio(this.folioToLink).subscribe({
      next: (res: any) => {
        this.message = res.message;
        this.folioToLink = '';
        this.loadTickets();
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Error al vincular el folio';
      }
    });
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
