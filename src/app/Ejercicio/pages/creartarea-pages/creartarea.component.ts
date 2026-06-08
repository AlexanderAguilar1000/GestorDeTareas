import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { AuthService } from '../../servicies/auth.service';
import { Router } from '@angular/router';
import { TareaServices } from '../../servicies/tarea.services';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-creartarea-pages',
  imports: [Navbar,FormsModule,CommonModule],
  templateUrl: './creartarea.component.html',
  styleUrls: ['./creartarea.component.css']
  
})
export default class CreartareaComponent {
  
  //username: string = '';
  titulo:string='';
  descripcion:string='';
  completado:string='';

  constructor(private tareaService:TareaServices,private router:Router){
    
  }


 formError:string='';

 CrearTarea():void
 {
    this.formError='';
    if(!this.titulo.trim()){
      this.formError='El título de la tarea es obligatorio.';
      return;
    }
    if(!this.descripcion.trim()){
      this.formError='La descripción de la tarea es obligatoria.';
      return;
    }

    const requestTarea={
      titulo:this.titulo.trim(),
      descripcion:this.descripcion.trim(),
      completado:this.completado
    };

    this.tareaService.creartarea(requestTarea).subscribe({
      next:()=>this.router.navigate(['/Inicio']),
      error:()=>{
        this.formError='Error al crear la tarea. Inténtalo de nuevo.';
      }
    })
 }
}
