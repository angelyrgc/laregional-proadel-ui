import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Response } from '../models/response';


const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})



export class InhabilitarService {

  constructor(
    private _http: HttpClient
  ) { }

  lista: any; 
  catalogo!: string; // URL CATÁLOGO
  listaCatalogo!: string; // LISTA DE CÓDIGOS DE CATÁLOGO

  url = environment.apiUrl;

  getActiveList(lista: string): any {
    return this._http.get<any>(this.url + lista);
  }

  getUnactiveList(lista: string): any {
    return this._http.get<any>(this.url + lista);
  }


  deactiveCode(codigo: string, catalogo: string): Observable<Response> {
    
      return this._http.patch<Response>(`${this.url}/${catalogo}/deshabilitar/${codigo}`,"");
    
  }

  activeCode(codigo: string, catalogo: string): Observable<Response> {
    
    return this._http.patch<Response>(`${this.url}/${catalogo}/habilitar/${codigo}`,"");
  
}


  
}
