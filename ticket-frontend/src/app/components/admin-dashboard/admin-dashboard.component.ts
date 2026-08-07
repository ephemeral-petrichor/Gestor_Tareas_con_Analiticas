import { Component, ViewEncapsulation} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  encapsulation: ViewEncapsulation.None, // <-- Agrega esta línea
  template: `
    <div style="max-width: 600px; margin: 30px auto; padding: 20px; font-family: Arial;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #eee; padding-bottom: 10px;">
        <h2>Panel de Administrador</h2>
        <button (click)="logout()" style="padding: 8px 15px; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer;">Cerrar Sesión</button>
      </div>

      <div style="margin-top: 20px; background: #f9f9f9; padding: 20px; border-radius: 8px;">
        <h3>Crear Cuenta para Técnico</h3>
        <form (ngSubmit)="createTech()">
          <div style="margin-bottom: 10px;">
            <label>Nombre del Técnico:</label><br>
            <input type="text" [(ngModel)]="techName" name="techName" required style="width: 100%; padding: 8px;">
          </div>
          <div style="margin-bottom: 10px;">
            <label>Email:</label><br>
            <input type="email" [(ngModel)]="techEmail" name="techEmail" required style="width: 100%; padding: 8px;">
          </div>
          <div style="margin-bottom: 10px;">
            <label>Contraseña:</label><br>
            <input type="password" [(ngModel)]="techPassword" name="techPassword" required style="width: 100%; padding: 8px;">
          </div>
          <button type="submit" style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">Crear Técnico</button>
        </form>
        <div *ngIf="successMessage" style="color: green; margin-top: 10px;">{{ successMessage }}</div>
        <div *ngIf="errorMessage" style="color: red; margin-top: 10px;">{{ errorMessage }}</div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent {
  techName = '';
  techEmail = '';
  techPassword = '';
  successMessage = '';
  errorMessage = '';

  constructor(private authService: AuthService, private ticketService: TicketService, private router: Router) {}

  createTech() {
    this.successMessage = '';
    this.errorMessage = '';
    this.ticketService.createTechnician({
      name: this.techName,
      email: this.techEmail,
      password: this.techPassword
    }).subscribe({
      next: (res: any) => {
        this.successMessage = res.message;
        this.techName = '';
        this.techEmail = '';
        this.techPassword = '';
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Error al crear técnico';
      }
    });
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
