import { HttpClient, HttpHandler, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Response } from '../models/response';
import { Transportistas } from '../models/transportistas';
import { ClientEdit } from '../models/clientedit';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiTransportistasService {


  url = environment.apiUrl + "/catalogotransportistas"

  constructor(
    private _http: HttpClient
  ) { }

  getTransportistas(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  addTransportista(transportista: Transportistas): Observable<Response> {
    return this._http.post<Response>(this.url, transportista, httOption)
  }

  deleteTransportista(transportista: string):  Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${transportista}`);
}

editClient(cliente: string, data: ClientEdit) {
  return this._http.patch<Response>(`${this.url}/modificar/${cliente}`, data);
}



}
