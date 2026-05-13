import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PagoPrestamos } from '../models/pagoprestamos';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiPagoPrestamosService {

  url = environment.apiUrl + "/pagoprestamos";
  urlFolio = environment.apiUrl + "/Folionota"


  constructor(
    private _http: HttpClient
  ) { }

  getPagoPrestamos(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addPagoPrestamos(pagoPrestamos: PagoPrestamos): Observable<Response> {
    return this._http.post<Response>(this.url, pagoPrestamos, httOption)
  }

  findPagoPrestamos(): any {
    return this._http.get<any>(this.url);
  }

  modifyPagoPrestamos(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }
}
