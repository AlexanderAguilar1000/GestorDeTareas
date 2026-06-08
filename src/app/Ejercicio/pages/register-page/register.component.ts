import { Component, signal } from '@angular/core';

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
  errorMessage = signal<string | null>(null);

  //crear el constructor 
  constructor(private authservice:AuthService,private router:Router){
    
  }
 
  CrearCuentaOficial():void{
    //creo el objeto 
    const request={
      username:this.username,
      password:this.password,
      firstname: this.firstname,
      lastname: this.lastname,
      country: this.country
    };

      this.authservice.register(request).subscribe({
        next:()=>this.router.navigate(['/Inicio']),
        error:(err)=>{
          const msg = err.error?.message || 'Error al registrar la cuenta. Intente nuevamente.';
          this.errorMessage.set(msg);
          setTimeout(() => this.errorMessage.set(null), 5000);
        }
      })
  }
}
