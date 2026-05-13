import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Prestatarios } from '../models/prestatarios';
import { Response } from '../models/response';
import { ClientEdit } from '../models/clientedit';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiPrestatariosService {


  url = environment.apiUrl + "/catalogoprestatarios";

  constructor(
    private _http: HttpClient
  ) { }

  getPrestatarios(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  addPrestatario(prestatario: Prestatarios): Observable<Response> {
    return this._http.post<Response>(this.url, prestatario, httOption)
  }

  deletePrestatario(prestatario: string):  Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${prestatario}`);
}

editClient(cliente: string, data: ClientEdit) {
  return this._http.patch<Response>(`${this.url}/modificar/${cliente}`, data);
}

}
