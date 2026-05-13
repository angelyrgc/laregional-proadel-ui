import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PagoTransporte } from '../models/pagotransporte';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiPagoTransporteService {

  url = environment.apiUrl + "/pagotransporte";
  urlFolio = environment.apiUrl + "/Folionota"


  constructor(
    private _http: HttpClient
  ) { }

  getPagoTransporte(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addPagoTransporte(pagoTransporte: PagoTransporte): Observable<Response> {
    return this._http.post<Response>(this.url, pagoTransporte, httOption)
  }

  findPagoTransporte(): any {
    return this._http.get<any>(this.url);
  }

  modifyPagoTransporte(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }
}
