import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PrecioProducto } from '../models/precioproducto';
import { PreciosManiobras } from '../models/preciosManiobras';
import { Producto } from '../models/producto';
import { Response } from '../models/response';
import { Insumo } from '../models/insumo';
import { InsumoEdit } from '../models/productoedit';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiInsumosService {

  url  = environment.apiUrl + '/catalogoinsumos'
  
  constructor(
    private _http: HttpClient
  ) { }

  getProducto(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  addProducto(producto: Insumo): Observable<Response> {
    return this._http.post<Response>(this.url, producto, httOption);
  }

  deleteProducto(producto: string):  Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${producto}`);
  }

  modifyProducto(cliente: string, precio: PrecioProducto): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/precio/${cliente}`, precio);
  }

  getTarifa(codigo: string): any {
    return this._http.get<any>(`${this.url}/${codigo}`);
  }

  editProducto(cliente: string, insumo: InsumoEdit): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/modificar/${cliente}`, insumo);
  }



}
