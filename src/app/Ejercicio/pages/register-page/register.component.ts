import { Component } from '@angular/core';

import { AuthService } from '../../servicies/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar/navbar';


@Component({
  selector: 'app-register',
  imports: [Navbar,FormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register-component.css']
})
export default class RegisterComponent 
{
  //inicializo  las variables 
  username: string = '';
  password: string = '';
  firstname: string = '';
  lastname: string = '';
  country: string = '';

  //crear el constructor 
  constructor(private authservice:AuthService,private router:Router){
    
  }
 
  registerError:string='';

  CrearCuentaOficial():void{
    this.registerError='';
    if(!this.username.trim() || !this.password.trim() || !this.firstname.trim() || !this.lastname.trim()){
      this.registerError='Por favor, completa los campos obligatorios (usuario, nombre, apellido y contraseña).';
      return;
    }
    if(this.password.length < 6){
      this.registerError='La contraseña debe tener al menos 6 caracteres.';
      return;
    }

    const request={
      username:this.username.trim(),
      password:this.password,
      firstname: this.firstname.trim(),
      lastname: this.lastname.trim(),
      country: this.country.trim()
    };

      this.authservice.register(request).subscribe({
        next:()=>this.router.navigate(['/Inicio']),
        error:()=>{
          this.registerError='Error al crear la cuenta. Inténtalo de nuevo.';
        }
      })
  }
}
