import { Component, inject } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { TareaServices } from '../../servicies/tarea.services';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../servicies/toast.service';

@Component({
  selector: 'app-ver-lista-de-tareas-page',
  imports: [Navbar, CommonModule],
  templateUrl: './ver-lista-de-tareas.component.html',
  styleUrl: './ver-lista-de-tareas.component.css',
})
export default class VerListaDeTareasPage {
  private toastService = inject(ToastService);
  mensaje = this.toastService.mensaje;

  constructor(
    private tareaService: TareaServices,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.tareaService.cargarTareas();
  }

  get tareasPendientes() {
    return (this.tareaService.tareas() || []).filter(tarea => !tarea.completado);
  }

  RedireccionagregarTarea() {
    this.router.navigate(['creartarea']);
  }

  RedireccionModificarTarea(id: number) {
    this.router.navigate(['ModificarTareas', id]);
  }

  toggleEstado(tarea: any, event: Event) {
    event.stopPropagation();

    const requestsustitucion = {
      titulo: tarea.titulo,
      descripcion: tarea.descripcion,
      completado: !tarea.completado,
    };
    this.tareaService
      .ModificaTarea(tarea.id_tarea_asignada, requestsustitucion)
      .subscribe({
        next: () => {
          this.tareaService.actualizarTareaEnMemoria(
            tarea.id_tarea_asignada,
            requestsustitucion
          );
          this.toastService.show('Tarea marcada como completada \u2714\uFE0F');
        },
        error: () => {
          this.toastService.show('Error al actualizar la tarea \u274C');
        },
      });
  }
}
