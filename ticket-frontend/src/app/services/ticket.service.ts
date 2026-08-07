import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  // Técnicos
  createTicket(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/tickets`, data);
  }

  getTechTickets(): Observable<any> {
    return this.http.get(`${this.apiUrl}/tech/tickets`);
  }

  updateTicket(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/tickets/${id}`, data);
  }

  addTicketUpdate(id: number, message: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/tickets/${id}/updates`, { message });
  }

  // Admin
  createTechnician(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/technicians`, data);
  }

  // Clientes
  linkFolio(folio: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/client/link-folio`, { folio });
  }

  getClientTickets(): Observable<any> {
    return this.http.get(`${this.apiUrl}/client/tickets`);
  }
}
