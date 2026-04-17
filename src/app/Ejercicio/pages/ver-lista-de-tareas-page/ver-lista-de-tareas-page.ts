import { Component, Signal, signal } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { TareaServices } from '../../servicies/tarea.services';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TareasActualizadasRequest } from '../../interface/TareasActualizadas';

@Component({
  selector: 'app-ver-lista-de-tareas-page',
  imports: [Navbar,CommonModule],
  templateUrl: './ver-lista-de-tareas.component.html',
  styleUrl: './ver-lista-de-tareas.component.css',
})
export default class VerListaDeTareasPage 
{

   //Componente 
   mensaje=signal<string|null>(null);



  //id!:number;
  //asi declaro una señal con un tipo de valor que espera
  //tareas!:Signal<TareasActualizadasRequest[]>;
  //primero inyectamos elservicio para poder llamar ala lista 
  constructor(private tareaService:TareaServices, private router:Router ,private route:ActivatedRoute){
    
  }

  //despues lo que hago crear una variable para guardar la data 
  //tareas = signal<any[]>([]); //asi se crea el nombre , depsues el tipo de datos y el valor 
   
  //se usa cuando quieres ejecuta algo al iniciar la página 
  //osea cuando llamen a este compoenente a travez de la routes 
  //me saldra la lista de tareas que tiene el usuario 
  ngOnInit(): void {
    //this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.tareaService.cargarTareas();
    
    /*
    this.tareaService.VerListaTareas().subscribe({
      next:(data)=>{
        //mira aca qui esta : Le digo  ngOnit es para correr un metodo apenas 
        //llamen a este componente   y le digo que la seña la actualiza 
        //this.tareas.set(data);
        this.tareaService.cargarTareas();
        console.log(data);
      },
      error:(err)=>{
        console.error("Error al obtener las tareas",err);
      }
    })
      */
  }

  get tareasPendientes(){
     return (this.tareaService.tareas() || []).filter((tarea)=>!tarea.completado);
  }


//.navigate(['/Inicio'])
  RedireccionagregarTarea()
  {
    this.router.navigate(['creartarea']);
  }


  //mira asi le envio 
  RedireccionModificarTarea(id:number){
    this.router.navigate(['ModificarTareas',id]);
  }


  toggleEstado(tarea:any,event:Event){
    //evita que se dispare el click del div
    event.stopPropagation();
    //cambiar el estado
    
    //
    const requestsustitucion={
      titulo:tarea.titulo,
      descripcion:tarea.descripcion,
      completado:!tarea.completado
    };
    this.tareaService.ModificaTarea(tarea.id_tarea_asignada,requestsustitucion).subscribe({
      next:()=>{
        this.tareaService.actualizarTareaEnMemoria(tarea.id_tarea_asignada,requestsustitucion);
        //console.log(tarea.id_tarea_asignada);
        this.mensaje.set("Tarea marcada como completada ✔️");
        
        //ocultar despues de 2 segundos
        setTimeout(()=>{
          this.mensaje.set(null);
        },2000)
      }
      ,error:(err)=>{
        //console.error("Error al actualizar la tarea ",err);
        this.mensaje.set("Erroa al actualizar la tarea ❌");

        setTimeout(()=>{
          this.mensaje.set(null);
        },2000);
        
      }
    })
  }
   
}
