import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { RegisterRequest } from '../interface/Ejercicio.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private LOGIN_URL='http://127.0.0.1:8080/auth/login';
  private REGISTER_URL='http://127.0.0.1:8080/auth/register';
  //CON ESTA CLAVE PERMITE RECUPERAR EL TOKEN 
  private tokenKey='authToken';//nombre de la llave donde se guardara el token 
  
  constructor(private httpClient:HttpClient,private router:Router){ }

  
 //Envia una petición POST al backend 
 //el tap permite realizar lógica adicional 

//Ojo siempre lo que le envie tiene que tener relación con lo que espera , si espera un username no puede enviar un user. 


 //Lo que hace es hacer una petición al backend  y si obtiente un json lo muestra por la consola 
  login(username:string,password:String):Observable<any>{
    //Tap se usa para ejecutar efectos secundarios 
    return this.httpClient.post<any>(this.LOGIN_URL,{username,password}).pipe(
      tap(response=>{
        if(response.token){
          console.log(response.token);
          
          //envio el token al localstorage 
          this.setToken(response.token);
          //localStorage.setItem('firstname',response.firstname);
          
        }
      }

      ))
  }
  
//metodos para enviar el token al localstorage 
//guardo la clave del token , junto con el token 
  private setToken(token:string):void{
    localStorage.setItem(this.tokenKey,token);
  }

  //Devuelve el token del locaslstorage a travez de la llave 
  //como estamos en un entorno de debuger .Valida que nuestro browser  esté inicializo el browser storage  
  private getToken():string |null{
    //esto comprueba que el codigo se esta ejecutando en el navegador devuel true o false 
    if(typeof window !=='undefined')//si es true extraigo el token del localstorage 
    {
      return localStorage.getItem(this.tokenKey);
    }
    else{
      return null;
    }
  }

  //metodo para validar el tiempo de expiración del token  y ver si el token existe dentro del localstorage 
  //Autenticamos 
  isAuthenticated():boolean{
    const token=this.getToken();
    if(!token){
       return false;
    }
    try {
      const payload=JSON.parse(atob(token.split('.')[1]));
      const exp=payload.exp*1000;
      return Date.now()<exp;
    } catch (e) {
      console.error('Token malformado, eliminando sesión:', e);
      localStorage.removeItem(this.tokenKey);
      return false;
    }
  }

  //cerrar sección 
  //cuando apriete logout eliminar la clave del localstorage con esto no permite recuperar el token 
  //y navegamos hasta la ruta login 
  logout():void{
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/login']);
  }

  //metodo para crear cuenta 
  register(request:RegisterRequest): Observable<any> {
    return this.httpClient.post<any>(this.REGISTER_URL, request).pipe(
      tap(response=>{
        if(response.token){
          this.setToken(response.token);
        }
      })
    );
  }

  getUsernameFromToken(): string | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.sub || null;
    } catch (e) {
      console.error('Error al decodificar el token:', e);
      return null;
    }
  }

}
