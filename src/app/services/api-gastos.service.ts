import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Gastos } from '../models/gastos';
import { Response } from '../models/response';
import { GastoEdit } from '../models/gastoedit';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiGastosService {

  url = environment.apiUrl + "/catalogogastos"

  constructor(
    private _http: HttpClient
  ) { }

  getGastos(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  addGasto(gasto: Gastos): Observable<Response> {
    return this._http.post<Response>(this.url, gasto, httOption)
  }

  deleteGasto(gasto: string):  Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${gasto}`);
}

editGasto(codigo:string, gasto: GastoEdit): Observable<Response> {
  return this._http.patch<Response>(`${this.url}/modificar/${codigo}`, gasto)
}

}