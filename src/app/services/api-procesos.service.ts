import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Procesos } from '../models/procesos';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 
@Injectable({
  providedIn: 'root'
})
export class ApiProcesosService {

  url = environment.apiUrl + "/procesos";
  urlFolio = environment.apiUrl + "/Folionota"


  constructor(
    private _http: HttpClient
  ) { }

  getProcesos(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFolio(): any {
    return this._http.get<any>(this.urlFolio);
  }

  addProcesos(procesos: Procesos): Observable<Response> {
    return this._http.post<Response>(this.url, procesos, httOption)
  }

  findProcesos(): any {
    return this._http.get<any>(this.url);
  }

  modifyProcesos(id: number, responsable: string): Observable<Response> {
    return this._http.put<Response>(`${this.url}/${id}/${responsable}`,"");
  }
}
