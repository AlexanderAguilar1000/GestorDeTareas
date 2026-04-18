import { Component } from '@angular/core';
import { AuthService } from '../../servicies/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';





//FormsModule para formularios reactivos 
@Component({
  selector: 'app-login.component',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})

//Los componentes son standalone y tengo que hacer las importaciones internamente 
export default class LoginComponent 
{ //enviar información desde el formulario 
  username:string='';
  password:string='';
  //creo un constructor para inyectar nuestro service que acabamos de crear 
  constructor(private authservice:AuthService,private router:Router){
    
  }

  //metodo para invocar el Login que tengo dentro del service 
  //llmo al metodo login del service 
  login():void{
    
    this.authservice.login(this.username,this.password).subscribe({
      next:()=>this.router.navigate(['/Inicio']),//si la autentificación es correcta lo envia a INICIIO 
      error:(err)=>{
        //console.error('Login fallo',err)
        const msg = err.error?.message || 'Error al registar credenciales';
        // Mostrarlo con un alert
        alert(msg);
      }
    });
  }

  CrearCuenta(){
    this.router.navigate(['/Register']);
  }

}
