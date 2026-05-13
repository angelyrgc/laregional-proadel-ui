import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Prestamos } from '../models/prestamos';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiPrestamosService {

  url = environment.apiUrl + "/prestamos";
  urlFolio = environment.apiUrl + "/Folionota"


  constructor(
    private _http: HttpClient
  ) { }

  getPrestamos(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addPrestamos(prestamos: Prestamos): Observable<Response> {
    return this._http.post<Response>(this.url, prestamos, httOption)
  }

  findPrestamos(): any {
    return this._http.get<any>(this.url);
  }

  modifyPrestamos(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }
}
