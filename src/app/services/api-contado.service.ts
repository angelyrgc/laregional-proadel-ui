import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Response } from '../models/response';
import { Contado } from '../models/contado';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiContadoService {


  url = environment.apiUrl + "/contado";
  urlFolio = environment.apiUrl + "/Foliocontado"


  constructor(
    private _http: HttpClient
  ) { }

  getContado(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addContado(contado: Contado): Observable<Response> {
    return this._http.post<Response>(this.url, contado, httOption)
  }

  findContado(): any {
    return this._http.get<any>(this.url);
  }

  modifyContado(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }

  getMovimientosContado(): any {
    return this._http.get<any>(this.url);
  }
  

}
