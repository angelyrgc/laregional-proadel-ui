import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Response } from '../models/response';
import { Transporte } from '../models/transporte';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiTransporteService {

  url = environment.apiUrl + "/transportistas";
  urlFolio = environment.apiUrl + "/FolioTransporte"


  constructor(
    private _http: HttpClient
  ) { }

  getTransporte(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addTransporte(transporte: Transporte): Observable<Response> {
    return this._http.post<Response>(this.url, transporte, httOption)
  }

  findTransporte(): any {
    return this._http.get<any>(this.url);
  }

  modifyTransporte(id: number): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}`,"");
  }
}
