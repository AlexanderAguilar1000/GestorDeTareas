import { Component, signal } from '@angular/core';

import { Navbar } from '../../components/navbar/navbar';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TareaServices } from '../../servicies/tarea.services';
import { TareasActualizadasRequest } from '../../interface/TareasActualizadas';


@Component({
  selector: 'app-modificar-tareas-page',
  imports: [Navbar,CommonModule,FormsModule],
  templateUrl: './modificar-tareas-page.html',
  styleUrl: './modificar-tareas-page.css',
})
export default  class ModificarTareasPage
{
  titulo: string = '';
  descripcion: string = '';
  completado: boolean =false;
  id!:number;
  errorMessage = signal<string | null>(null);
  constructor(private ruta:Router,private  tareaService:TareaServices,private route:ActivatedRoute){

  }
  //tareas=this.tareaService.tareas;

  //SABES PORQUE CUANDO GUARDAS LA TAREA EN LA BASE DE DATOS 
  //SE CAMBIA LOS DATOS DEL FORMULARIO  ES POR ONIT SE EJECURA 
  //LO QUE HACE ES SIMEPRE VAYA A LA BASE DE DATOS Y LO ACTUALIZE A CADA RATO 
  ngOnInit() {
    //extraigo el id que le estoy envianod desde el component ver lista de tareas
  this.id = Number(this.route.snapshot.paramMap.get('id'));
  
  const tarea=this.tareaService.tareas().find(t=>t.id_tarea_asignada===this.id);
  if (tarea){
    this.titulo=tarea.titulo;
    this.descripcion=tarea.descripcion;
    this.completado=tarea.completado
  }
  else{
     this.tareaService.ExtraerTarea(this.id).subscribe({
      next:(data)=>{
        this.titulo=data.titulo;
        this.descripcion=data.descripcion;
        this.completado=data.completado;
      },
      error:(err)=>{
        const msg = err.error?.message || 'Error al cargar la tarea. Intente nuevamente.';
        this.errorMessage.set(msg);
      }
    });
  }
  //accedo al abase de datos y modifico los valores ahora como estas 
  //varibales estan en el formulario entonces se asignan 
  
  }
    
  
  


  GuardarModificacion()
  {
    const request1={
      titulo:this.titulo,
      descripcion:this.descripcion,
      completado:this.completado
    }
    this.tareaService.ModificaTarea(this.id,request1).subscribe({
       next:()=>{
        this.tareaService.actualizarTareaEnMemoria(this.id,request1);
         this.ruta.navigate(['/VerListaDeTareas']);
      },
       error:(err)=>{
        const msg = err.error?.message || 'Error al guardar los cambios. Intente nuevamente.';
        this.errorMessage.set(msg);
        setTimeout(() => this.errorMessage.set(null), 5000);
       }
         
       /*
       this.tareaService.tareasSignal.update(lista=>lista.map(t=>
        t.id_tarea_asignada===this.id
       ))*/
      }
    )
  }
  /*
  ngOnInit(){
    const id=this
  }
   */
}
