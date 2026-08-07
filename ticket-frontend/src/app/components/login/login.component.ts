import { Component, ViewEncapsulation} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  encapsulation: ViewEncapsulation.None, // <-- Agrega esta línea
  template: `
    <div style="max-width: 400px; margin: 50px auto; padding: 20px; border: 1px solid #ccc; border-radius: 8px; font-family: Arial;">
      <h2>Iniciar Sesion</h2>
      <form (ngSubmit)="onLogin()">
        <div style="margin-bottom: 15px;">
          <label>Email:</label><br>
          <input type="email" [(ngModel)]="email" name="email" required style="width: 100%; padding: 8px; box-sizing: border-box;">
        </div>
        <div style="margin-bottom: 15px;">
          <label>Contraseña:</label><br>
          <input type="password" [(ngModel)]="password" name="password" required style="width: 100%; padding: 8px; box-sizing: border-box;">
        </div>
        <button type="submit" style="width: 100%; padding: 10px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">Ingresar</button>
      </form>
      <p style="margin-top: 15px; text-align: center;">
        ¿No tienes cuenta? <a routerLink="/register">Regístrate como cliente</a>
      </p>
      <div *ngIf="errorMessage" style="color: red; margin-top: 10px; text-align: center;">{{ errorMessage }}</div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        const role = res.user.role;
        if (role === 'admin') {
          this.router.navigate(['/admin']);
        } else if (role === 'tech') {
          this.router.navigate(['/tech']);
        } else {
          this.router.navigate(['/client']);
        }
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Credenciales inválidas';
      }
    });
  }
}
