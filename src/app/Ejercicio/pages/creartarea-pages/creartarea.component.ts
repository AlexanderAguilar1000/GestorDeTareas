import { Component, signal } from '@angular/core';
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
  errorMessage = signal<string | null>(null);

  constructor(private tareaService:TareaServices,private router:Router){
    
  }


 CrearTarea():void
 {
    const requestTarea={
      titulo:this.titulo,
      descripcion:this.descripcion,
      completado:this.completado
    };

    this.tareaService.creartarea(requestTarea).subscribe({
      next:()=>this.router.navigate(['/Inicio']),
      error:(err)=>{
        const msg = err.error?.message || 'Error al crear la tarea. Intente nuevamente.';
        this.errorMessage.set(msg);
        setTimeout(() => this.errorMessage.set(null), 5000);
      }
    })
 }
}
