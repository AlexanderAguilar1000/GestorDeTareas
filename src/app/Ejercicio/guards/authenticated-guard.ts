import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../servicies/auth.service';

export const AuthenticatedGuard: CanActivateFn = (route, state) => {
  const authService=inject(AuthService);//inyecto el servicio que tengo 
  const router=inject(Router);//esto es para las rutas 

  //para ver si el usuario ha sido autenticado  y el token no caduco
  if(authService.isAuthenticated()){
    return router.navigate(['/Inicio']);//Con esto si el usuario esta autennticado  y pone login en el URL 
                                        //Lo redirecciona a la pagina Inicio 
  }
  else{
    //se usa corchete porque, navigate espera una arreglo de rutas no un string  y con esto lo busca en la lista de routeroutlet y permite la 
    //redirección de página 
    return true;//si no cumple con los requisitos lo redirecciona al login 
  }
};
