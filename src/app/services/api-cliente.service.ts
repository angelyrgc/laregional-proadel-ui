import { HttpClient, HttpHandler, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Cliente } from '../models/clientes';
import { LimiteCredito } from '../models/limitecredito';
import { Response } from '../models/response';
import { ClientEdit } from '../models/clientedit';



const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json',
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiClienteService {

  url = environment.apiUrl + "/catalogoclientes"

  constructor(
    private _http: HttpClient
  ) { 
    
  }

  getClientes(): Observable<Response> {
    
    return this._http.get<Response>(this.url);
  }

  getDestino(cliente: string): Observable<Response> {
    return this._http.get<Response>(`${this.url}/${cliente}`)
  }

  addClient(cliente: Cliente): Observable<Response> {
    return this._http.post<Response>(this.url, cliente, httOption)
  }

  deleteClient(cliente: string):  Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${cliente}`);
}

  modifyClient(cliente: string, limite: LimiteCredito): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/${cliente}`, limite);
  }

  editClient(cliente: string, data: ClientEdit) {
    return this._http.patch<Response>(`${this.url}/modificar/${cliente}`, data);
  }

}
