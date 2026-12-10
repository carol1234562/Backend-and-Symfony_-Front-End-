import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Nurse } from '../models/nurse';

@Injectable({
  providedIn: 'root'
})
export class NurseService {
  private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:8000/nurse';

  private currentNurse: Nurse | null = null;

  setLoggedNurse(nurse: Nurse): void {
    this.currentNurse = nurse;
    localStorage.setItem('loggedNurse', JSON.stringify(nurse));
  }

  getLoggedNurse(): Nurse | null {
    if (!this.currentNurse) {
      const saved = localStorage.getItem('loggedNurse');
      if (saved) {
        this.currentNurse = JSON.parse(saved);
      }
    }
    return this.currentNurse;
  }

  logout(): void {
    this.currentNurse = null;
    localStorage.removeItem('loggedNurse');
  }


  //  Listar enfermeros 
  getAllNurses(): Observable<Nurse[]> {
    return this.http.get<Nurse[]>(`${this.apiUrl}/index`);
  }

  // Registro 
  register(nurse: Nurse): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, nurse);
  }

  //Login
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // Búsqueda 
  searchNurses(query: string): Observable<Nurse[]> {
    return this.http.get<Nurse[]>(`${this.apiUrl}/search?q=${encodeURIComponent(query)}`);
  }

  //  Actualizar perfil
  updateNurse(id: number, nurse: Nurse): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, nurse);
  }

  // Darse de baja 
  deleteNurse(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}