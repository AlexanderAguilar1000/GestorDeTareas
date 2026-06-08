import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { RegisterRequest } from '../interface/Ejercicio.interface';
import { Observable } from 'rxjs';
import { TareaRequest } from '../interface/TareaInterface';
import { TareaModificadaRequest } from '../interface/TareaModificada';
import { TareasActualizadasRequest } from '../interface/TareasActualizadas';

@Injectable({
  providedIn: 'root',
})
export class TareaServices
{
  private CREAR_TAREA_URL='http://127.0.0.1:8080/tarea/creartarea';
  private LISTA_TAREAS_URL='http://127.0.0.1:8080/tarea/ListaTareas';
  private BUSCAR_TAREA_URL='http://127.0.0.1:8080/tarea/BuscarTarea';//si tiene un id no le pongas 
  private MODIFICAR_TAREA_URL='http://127.0.0.1:8080/tarea/ModificarTareas';                                                                  //lo pones cuando llamas al metodo 
  private LISTA_TAREAS_PENDIENTES='http://127.0.0.1:8080/tarea/BuscarTareasTerminadas'
  //LOQUE AGREGUE 
  //la señal 
  private tareasSignal=signal<TareasActualizadasRequest[]>([]);
  //exponen la señal para que la lean, pero no la modifiquen 
  tareas=this.tareasSignal.asReadonly();
  

   //cargar datos en memoria 
   
  cargarTareas(){
    const token = localStorage.getItem(this.tokenKey1);
    if(!token){
      console.error('No se encontró token de autenticación. Redirigiendo al login.');
      this.router.navigate(['/Login']);
      return;
    }

    const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
       });
       this.httpClient.get<TareasActualizadasRequest[]>(this.LISTA_TAREAS_URL,{headers}).subscribe({
        next:(data)=>{
          this.tareasSignal.set(data);
        },
        error:(err)=>{
          console.error('Error al cargar las tareas:', err);
          if(err.status === 401 || err.status === 403){
            this.router.navigate(['/Login']);
          }
        }
       });
   }
   
   //actualizar tarea any significa cualquier dato puede recibir 
   actualizarTareaEnMemoria(id:number,request:any){//recibe el id de la tarea a modificar  y el objeto para remplazarlo
    this.tareasSignal.update(lista=>lista.map( //Lista significa la lista actual  .
      t=>t.id_tarea_asignada===id              //Después la lista.map  lo que hace es recorrear la lista actual  y devuelve una lista nueva
      ?{...t,...request}                       //despues se recorre "t" y si el id de la tarea es al que quiero modificar  
                                                 //lo que hace es remplazar el objeto antiguo por el nuevo, que es  el request 
      :t                                         //ahora esto es un if  cuando hay "?". Si encuentra la tarea que va a modificar en el array lo cambia y devuelve la lista 
                                                //con el ojeto cambiado 
                                                 //sino la lista lo deja igual eso significa ":t" devuelve la lista actual 
    ))
   }

  private tokenKey1='authToken';
  //aca recibe un objeto
  constructor(private httpClient:HttpClient,private router:Router){ }

  creartarea(requesttarea:TareaRequest):Observable<any>
  {
    const token=localStorage.getItem(this.tokenKey1);
    if(!token){
      this.router.navigate(['/Login']);
      return new Observable(subscriber => subscriber.error({status: 401, message: 'No autenticado'}));
    }
    const headers=new HttpHeaders({
      Authorization:`Bearer ${token}`
    });
    return this.httpClient.post<any>(this.CREAR_TAREA_URL,requesttarea,{headers});
  }


  ModificaTarea(id: number,requesttarea:TareaModificadaRequest):Observable<any>
  {
    const token=localStorage.getItem(this.tokenKey1);
    if(!token){
      this.router.navigate(['/Login']);
      return new Observable(subscriber => subscriber.error({status: 401, message: 'No autenticado'}));
    }
    const headers=new HttpHeaders({
      Authorization:`Bearer ${token}`
    });
    return this.httpClient.put<any>(`${this.MODIFICAR_TAREA_URL}/${id}`,requesttarea,{headers});
  }

  //si quiero que llame  a subscribe tengo que enviarle el observable para que cuando iyecte lo detecte  y pueda
  //llamar subscreibe que es como que dice ok se dio la petición http que quieres que haga .
  ExtraerTarea(id:number):Observable<any>
  {
    const token=localStorage.getItem(this.tokenKey1);
    if(!token){
      this.router.navigate(['/Login']);
      return new Observable(subscriber => subscriber.error({status: 401, message: 'No autenticado'}));
    }
    const headers=new HttpHeaders({
      Authorization:`Bearer ${token}`
    });
    return  this.httpClient.get(`${this.BUSCAR_TAREA_URL}/${id}`,{headers});
  }




  //aca no resibe asi que es diferente
  VerListaTareas():Observable<any>
  {
    const token=localStorage.getItem(this.tokenKey1);
    if(!token){
      this.router.navigate(['/Login']);
      return new Observable(subscriber => subscriber.error({status: 401, message: 'No autenticado'}));
    }
    const headers=new HttpHeaders({
      Authorization:`Bearer ${token}`
    });
    return this.httpClient.get<any>(this.LISTA_TAREAS_URL,{headers});
  }




}
