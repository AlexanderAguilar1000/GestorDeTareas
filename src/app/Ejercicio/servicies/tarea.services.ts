import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { TareaRequest } from '../interface/TareaInterface';
import { TareaModificadaRequest } from '../interface/TareaModificada';
import { TareasActualizadasRequest } from '../interface/TareasActualizadas';
import { TAREA_ENDPOINTS } from '../config/api.config';

@Injectable({
  providedIn: 'root',
})
export class TareaServices {
  private tareasSignal = signal<TareasActualizadasRequest[]>([]);
  tareas = this.tareasSignal.asReadonly();

  constructor(private httpClient: HttpClient, private router: Router) {}

  cargarTareas(): void {
    this.httpClient.get<TareasActualizadasRequest[]>(TAREA_ENDPOINTS.lista).subscribe(data => {
      this.tareasSignal.set(data);
    });
  }

  actualizarTareaEnMemoria(id: number, request: any): void {
    this.tareasSignal.update(lista =>
      lista.map(t => (t.id_tarea_asignada === id ? { ...t, ...request } : t))
    );
  }

  creartarea(requesttarea: TareaRequest): Observable<any> {
    return this.httpClient.post<any>(TAREA_ENDPOINTS.crear, requesttarea);
  }

  ModificaTarea(id: number, requesttarea: TareaModificadaRequest): Observable<any> {
    return this.httpClient.put<any>(`${TAREA_ENDPOINTS.modificar}/${id}`, requesttarea);
  }

  ExtraerTarea(id: number): Observable<any> {
    return this.httpClient.get(`${TAREA_ENDPOINTS.buscar}/${id}`);
  }

  VerListaTareas(): Observable<any> {
    return this.httpClient.get<any>(TAREA_ENDPOINTS.lista);
  }
}
