import { Routes } from '@angular/router';
import { AuthGuard } from './Ejercicio/guards/auth-guard';
import { AuthenticatedGuard } from './Ejercicio/guards/authenticated-guard';

export const routes: Routes = [
  {
    path:'Login',
    loadComponent:()=>import('./Ejercicio/pages/login-page/login.component'),
    canActivate:[AuthenticatedGuard]
  },
  {
    path:'Inicio',
    loadComponent:()=>import('./Ejercicio/pages/Inicio-page/inicio.component/inicio.component'),
    //para proteger las rutas Si el usuario no esta authenticated no lo deja ir a inicio 
    //sin guard el usuario puede navegar entre paginas sin estar autenticado 
    canActivate: [AuthGuard],
     
     
  },
  {
    path:'Register',
    loadComponent:()=>import('./Ejercicio/pages/register-page/register.component')
    //para proteger las rutas Si el usuario no esta authenticated no lo deja ir a inicio 
    //sin guard el usuario puede navegar entre paginas sin estar autenticado 
     //canActivate: [AuthGuard]
  },
  {
    path:'creartarea',
    loadComponent:()=>import('./Ejercicio/pages/creartarea-pages/creartarea.component'),
    canActivate: [AuthGuard]
  },
  {
    path:'VerListaDeTareas',
    loadComponent:()=>import('./Ejercicio/pages/ver-lista-de-tareas-page/ver-lista-de-tareas-page'),
    canActivate: [AuthGuard]
  },
  {
    path:'ModificarTareas/:id',
    loadComponent:()=>import('./Ejercicio/pages/modificar-tareas-page/modificar-tareas-page'),
    canActivate: [AuthGuard]
  },
  {
    path:'**',
    redirectTo:'Login'

        
  },



];
