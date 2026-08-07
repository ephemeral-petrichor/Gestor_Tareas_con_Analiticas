import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="max-width: 400px; margin: 50px auto; padding: 20px; border: 1px solid #ccc; border-radius: 8px; font-family: Arial;">
      <h2>Registro de Cliente</h2>
      <form (ngSubmit)="onRegister()">
        <div style="margin-bottom: 15px;">
          <label>Nombre:</label><br>
          <input type="text" [(ngModel)]="name" name="name" required style="width: 100%; padding: 8px; box-sizing: border-box;">
        </div>
        <div style="margin-bottom: 15px;">
          <label>Email:</label><br>
          <input type="email" [(ngModel)]="email" name="email" required style="width: 100%; padding: 8px; box-sizing: border-box;">
        </div>
        <div style="margin-bottom: 15px;">
          <label>Contraseña:</label><br>
          <input type="password" [(ngModel)]="password" name="password" required style="width: 100%; padding: 8px; box-sizing: border-box;">
        </div>
        <button type="submit" style="width: 100%; padding: 10px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer;">Registrarse</button>
      </form>
      <p style="margin-top: 15px; text-align: center;">
        ¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a>
      </p>
      <div *ngIf="errorMessage" style="color: red; margin-top: 10px; text-align: center;">{{ errorMessage }}</div>
    </div>
  `
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    this.authService.register({ name: this.name, email: this.email, password: this.password }).subscribe({
      next: () => {
        this.router.navigate(['/client']);
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Error al registrarse';
      }
    });
  }
}
