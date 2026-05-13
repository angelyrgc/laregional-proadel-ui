import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Maniobra } from '../models/maniobra';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiManiobrasService {

 /* url: string = 'https://localhost:44348/proadel/maniobras'
  urlFolio: string = 'https://localhost:44348/proadel/Foliomaniobras'
  urlCodigo: string = 'https://localhost:44348/proadel/maniobras'
  urlCatalogo: string = 'https://localhost:44348/proadel/catalogomaniobras' */


  private urlFolio = environment.apiUrl + "/Foliomaniobras";
  private urlCodigo =  environment.apiUrl + "/maniobras";
  private urlCatalogo = environment.apiUrl + "/catalogomaniobras";
   private url = environment.apiUrl + "/maniobras"

  constructor(
    private _http: HttpClient
  ) { } 

  getMovimientosManiobras(): any {
    return this._http.get<any>(this.url);
  }

  addManiobra(maniobra: Maniobra): Observable<Response> {
    return this._http.post<Response>(this.url, maniobra, httOption)
  }

  getFolio() : any {
    return this._http.get<any>(this.urlFolio);
  }

  modifyManiobra(id: number, tipoNota: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${tipoNota}`,"");
  }





}
