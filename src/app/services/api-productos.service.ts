import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PrecioProducto } from '../models/precioproducto';
import { PreciosManiobras } from '../models/preciosManiobras';
import { Producto } from '../models/producto';
import { Response } from '../models/response';
import { InsumoEdit, ProductoEdit } from '../models/productoedit';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiProductosService {

  url  = environment.apiUrl + '/catalogoproductos'
  
  constructor(
    private _http: HttpClient
  ) { }

  getProducto(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getProductoDisponible(): Observable<Response> {
    return this._http.get<Response>(environment.apiUrl + '/productordisponible');
  }

  addProducto(producto: Producto): Observable<Response> {
    return this._http.post<Response>(this.url, producto, httOption);
  }

  deleteProducto(producto: string):  Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${producto}`);
  }

  modifyProducto(cliente: string, precio: ProductoEdit): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/precio/${cliente}`, precio);
  }

  getTarifa(codigo: string): any {
    return this._http.get<any>(`${this.url}/${codigo}`);
  }

  modifyPrecio(precios: PreciosManiobras, producto: string): any {
    return this._http.patch<any>(`${this.url}/maniobras/${producto}`, precios);
  }




  
}
