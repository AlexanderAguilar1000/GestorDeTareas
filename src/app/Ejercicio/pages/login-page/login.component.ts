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

  loginError:string='';

  login():void{
    this.loginError='';
    if(!this.username.trim() || !this.password.trim()){
      this.loginError='Por favor, completa todos los campos.';
      return;
    }

    this.authservice.login(this.username.trim(),this.password).subscribe({
      next:()=>this.router.navigate(['/Inicio']),
      error:()=>{
        this.loginError='Credenciales incorrectas. Inténtalo de nuevo.';
      }
    });
  }

  CrearCuenta(){
    this.router.navigate(['/Register']);
  }

}
