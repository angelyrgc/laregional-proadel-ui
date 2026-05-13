import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PagoProveedores } from '../models/pagoproveedores';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiPagoProveedoresService {

  url = environment.apiUrl + "/pagoproveedores";
  urlFolio = environment.apiUrl + "/Folionota"


  constructor(
    private _http: HttpClient
  ) { }

  getPagoProveedores(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addPagoProveedores(pagoProveedores: PagoProveedores): Observable<Response> {
    return this._http.post<Response>(this.url, pagoProveedores, httOption)
  }

  findPagoProveedores(): any {
    return this._http.get<any>(this.url);
  }

  modifyPagoProveedores(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }
}
