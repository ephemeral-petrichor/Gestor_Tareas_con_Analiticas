import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { TechDashboardComponent } from './components/tech-dashboard/tech-dashboard.component';
import { ClientDashboardComponent } from './components/client-dashboard/client-dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'tech', component: TechDashboardComponent },
  { path: 'client', component: ClientDashboardComponent },
  { path: '**', redirectTo: 'login' }
];
