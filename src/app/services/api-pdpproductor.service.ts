import { Injectable } from '@angular/core';
import { Response } from '../models/response';
import { PDPProductor } from '../models/pdpproductor';
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { NuevoCredito } from '../models/nuevocredito';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 


@Injectable({
  providedIn: 'root'
})
export class ApiPDPProductorService {

  url = environment.apiUrl + "/pagoproductoproductor";
  urlFolio = environment.apiUrl + "/folionota"


  constructor(
    private _http: HttpClient
  ) { }


  getCredito(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addCredito(credito: PDPProductor): Observable<Response> {
    return this._http.post<Response>(this.url, credito, httOption)
  }

  findCredito(): any {
    return this._http.get<any>(this.url);
  }

  modifyCredito(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }
}
