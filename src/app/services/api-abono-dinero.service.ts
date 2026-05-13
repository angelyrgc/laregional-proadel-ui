import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AbonoDinero } from '../models/abonodinero';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 


@Injectable({
  providedIn: 'root'
})
export class ApiAbonoDineroService {

  
  url = environment.apiUrl + "/abonodinero";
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

  addCobranza(cobranza: AbonoDinero): Observable<Response> {
    return this._http.post<Response>(this.url, cobranza, httOption)
  }

  findCobranza(): any {
    return this._http.get<any>(this.url);
  }

  modifyCobranza(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }
}
