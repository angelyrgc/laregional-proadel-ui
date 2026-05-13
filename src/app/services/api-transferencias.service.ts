import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Response } from '../models/response';
import { Transferencias } from '../models/transferencias';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiTransferenciasService {

  url = environment.apiUrl + "/transferencias";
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

  modifyTransferencias(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }
}
