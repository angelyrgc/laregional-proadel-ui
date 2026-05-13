import { Injectable } from '@angular/core';
import { Response } from '../models/response';
import { InsumoCredito } from '../models/insumoscredito';
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 


@Injectable({
  providedIn: 'root'
})
export class ApiInsumosCreditoService {

  url = environment.apiUrl + "/insumoscredito";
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

  addCredito(credito: InsumoCredito): Observable<Response> {
    return this._http.post<Response>(this.url, credito, httOption)
  }

  findCredito(): any {
    return this._http.get<any>(this.url);
  }

  modifyCredito(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }


}
