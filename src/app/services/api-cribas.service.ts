import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

import { Response } from '../models/response';
import { Cribas } from '../models/cribas';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 


@Injectable({
  providedIn: 'root'
})
export class ApiCribasService {

  url = environment.apiUrl + "/criba";
  urlFolio = environment.apiUrl + "/folionota"


  constructor(
    private _http: HttpClient
  ) { }

  getCobranza(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addCobranza(cobranza: Cribas): Observable<Response> {
    return this._http.post<Response>(this.url, cobranza, httOption)
  }

  findCobranza(): any {
    return this._http.get<any>(this.url);
  }

  modifyCobranza(id: number): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}`,"");
  }
}
