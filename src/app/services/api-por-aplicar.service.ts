import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Transferencias } from '../models/transferencias';
import { Response } from '../models/response';
import { PorAbonar } from '../models/porabonar';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 


@Injectable({
  providedIn: 'root'
})
export class ApiPorAplicarService {

  
  url = environment.apiUrl + "/poraplicar";
  urlFolio = environment.apiUrl + "/Folionota"


  constructor(
    private _http: HttpClient
  ) { }

  getTransferencias(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addTransferencias(transferencias: Transferencias): Observable<Response> {
    return this._http.post<Response>(this.url, transferencias, httOption)
  }

  findTransferencias(): any {
    return this._http.get<any>(this.url);
  }

  modifyTransferencias(id: number): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}`,"");
  }

  addPorAbonar(porAbonar: PorAbonar): Observable<Response> {
    return this._http.post<Response>(environment.apiUrl + "/porabonar", porAbonar, httOption)
  }

  getPorAbonar(): Observable<Response> {
    return this._http.get<Response>(environment.apiUrl + "/porabonar")
  }

  findPorAbonar() : any {
    return this._http.get<any>(environment.apiUrl + "/porabonar");
  }


  modifyPorAbonar(id: number): Observable<Response> {
    return this._http.put<Response>(`${environment.apiUrl + "/porabonar"}/${id}`,"");
  }



}
