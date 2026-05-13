import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Contado } from '../models/contado';
import { Response } from '../models/response';
import { Contador } from '../models/contador';
import { Correo } from '../models/mail';
import { Telefono } from '../models/telefono';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 


@Injectable({
  providedIn: 'root'
})
export class ApiContadoresService {

  url = environment.apiUrl + "/catalogocontadores";



  constructor(
    private _http: HttpClient
  ) { }

  getContador(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }


  addContador(contador: Contador): Observable<Response> {
    return this._http.post<Response>(this.url, contador, httOption)
  }


  modifyCorreo(id: number, correo: Correo): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/correo/${id}`, correo);
  }

  modifyTelefono(id: number, telefono: Telefono): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/telefono/${id}`, telefono);
  }

  deleteContador(contador: string) {
    
      return this._http.delete<Response>(`${this.url}/${contador}`);
  
  }

}
