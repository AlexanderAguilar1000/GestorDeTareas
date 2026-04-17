import { Component } from '@angular/core';
import { AuthService } from '../../servicies/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  
})
export class Navbar {
 
  constructor(private authservice:AuthService,private router:Router){
    
  }
 
  logout():void{
    this.authservice.logout();
    
  }

  /*
  creartarea(){
    this.router.navigate(['creartarea']);
  }
    */

  VerListaDeTareas()
  {
    this.router.navigate(['VerListaDeTareas']);
  }
}
