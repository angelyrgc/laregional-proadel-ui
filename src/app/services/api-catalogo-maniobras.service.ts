import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PreciosManiobras } from '../models/preciosManiobras';
import { ProductoManiobra } from '../models/productoManiobra';
import { Response } from '../models/response';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json',
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiCatalogoManiobrasService {


    url = environment.apiUrl + "/catalogomaniobras"

  constructor(
    private _http: HttpClient
  ) { }

  getCatalogoManiobras(): any {
    return this._http.get<any>(this.url);
  }

  getTarifa(codigo: string): any {
    return this._http.get<any>(`${this.url}/${codigo}`);
  }

  modifyPrecio(precios: PreciosManiobras, producto: string): any {
    return this._http.patch<any>(`${this.url}/${producto}`, precios);
  }

  addManiobraProduct(maniobraProduct: ProductoManiobra): Observable<Response> {
    return this._http.post<Response>(this.url, maniobraProduct, httOption);
  }

  deleteManiobraProduct(codigo: string): Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${codigo}`);
  }



}
