import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Bancos } from '../models/bancos';
import { Response } from '../models/response';
import { environment } from 'src/environments/environment';
import { BancoEdit } from '../models/bancoedit';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})

export class ApiBancosService {

  url = environment.apiUrl + "/catalogobancos"

  constructor(
    private _http: HttpClient,
  ) { }
  

  getBancos(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  addBancos(banco: Bancos): Observable<Response> {
    return this._http.post<Response>(this.url, banco, httOption)
  }


  deleteBancos(banco: string):  Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${banco}`);
  }

  editBanco(codigo: string, banco: BancoEdit):  Observable<Response> {
    return this._http.patch<Response>(`${this.url}/${codigo}`,banco);
  }


}