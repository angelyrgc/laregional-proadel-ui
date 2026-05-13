import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Proveedor } from '../models/proveedor';
import { Response } from '../models/response';
import { ProveedorEdit } from '../models/proveedoredit';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 


@Injectable({
  providedIn: 'root'
})
export class ApiProveedoresService {
  url = environment.apiUrl + "/catalogoproveedores"

  constructor(
    private _http: HttpClient
  ) { }

  getProveedores(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  addProveedor(proveedor: Proveedor): Observable<Response> {
    return this._http.post<Response>(this.url, proveedor, httOption)
  }

  deleteProveedor(proveedor: string):  Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${proveedor}`);
  }

  editProveedor(codigo:string, proveedor: ProveedorEdit): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/modificar/${codigo}`, proveedor)
  }


}
