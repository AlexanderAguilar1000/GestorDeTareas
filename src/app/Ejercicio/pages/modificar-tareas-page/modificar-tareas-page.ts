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
  //asi lo asigno 
  //tareas=signal<TareasActualizadasRequest[]>;
  titulo: string = '';
  descripcion: string = '';
  completado: boolean =false;
  id!:number;//asi se declara un varibale global 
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
     this.tareaService.ExtraerTarea(this.id).subscribe(data=>{
    this.titulo=data.titulo;
    this.descripcion=data.descripcion;
    this.completado=data.completado;
    });
  }
  //accedo al abase de datos y modifico los valores ahora como estas 
  //varibales estan en el formulario entonces se asignan 
  
  }
    
  
  


  formError:string='';

  GuardarModificacion()
  {
    this.formError='';
    if(!this.titulo.trim()){
      this.formError='El título es obligatorio.';
      return;
    }
    if(!this.descripcion.trim()){
      this.formError='La descripción es obligatoria.';
      return;
    }

    const request1={
      titulo:this.titulo.trim(),
      descripcion:this.descripcion.trim(),
      completado:this.completado
    }
    this.tareaService.ModificaTarea(this.id,request1).subscribe({
       next:()=>{
        this.tareaService.actualizarTareaEnMemoria(this.id,request1);
         this.ruta.navigate(['/VerListaDeTareas']);
      },
       error:()=>{
        this.formError='Error al actualizar la tarea. Inténtalo de nuevo.';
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
