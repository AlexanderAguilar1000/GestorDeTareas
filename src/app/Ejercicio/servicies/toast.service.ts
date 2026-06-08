import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private mensajeSignal = signal<string | null>(null);
  mensaje = this.mensajeSignal.asReadonly();

  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  show(texto: string, duracion: number = 2000): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.mensajeSignal.set(texto);
    this.timeoutId = setTimeout(() => {
      this.mensajeSignal.set(null);
      this.timeoutId = null;
    }, duracion);
  }
}
