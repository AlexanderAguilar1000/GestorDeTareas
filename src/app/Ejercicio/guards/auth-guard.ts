import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../servicies/auth.service';
import { inject } from '@angular/core';

//Esto es para la authentificación 
export const AuthGuard: CanActivateFn = (route, state) => {
  const authService=inject(AuthService);//inyecto el servicio que tengo 
  const router=inject(Router);//esto es para las rutas 

  //para ver si el usuario ha sido autenticado  y el token no caduco
  if(authService.isAuthenticated()){
    return true;//esto lo deja pasar
  }
  else{
    //se usa corchete porque, navigate espera una arreglo de rutas no un string  y con esto lo busca en la lista de routeroutlet y permite la 
    //redirección de página 
    return router.navigate(['/login']);//si no cumple con los requisitos lo redirecciona al login 
  }
};
