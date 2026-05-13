import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EBoleta } from '../models/eboleta';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiEBoletaService {

  url = environment.apiUrl + "/eboleta";
  urlFolio = environment.apiUrl + "/Folionota"


  constructor(
    private _http: HttpClient
  ) { }

  getEBoleta(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addEBoleta(eboleta: EBoleta): Observable<Response> {
    return this._http.post<Response>(this.url, eboleta, httOption)
  }

  findEBoleta(): any {
    return this._http.get<any>(this.url);
  }

  modifyEBoleta(id: number): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}`,"");
  }
}
