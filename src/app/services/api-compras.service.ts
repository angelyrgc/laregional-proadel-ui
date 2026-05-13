import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Compras } from '../models/compras';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiComprasService {

  url = environment.apiUrl + "/Compras";
  urlFolio = environment.apiUrl + "/FolioCompras"


  constructor(
    private _http: HttpClient
  ) { }

  getCompras(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addCompras(compra: Compras): Observable<Response> {
    return this._http.post<Response>(this.url, compra, httOption)
  }

  findCompras(): any {
    return this._http.get<any>(this.url);
  }

  modifyCompras(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }
}
