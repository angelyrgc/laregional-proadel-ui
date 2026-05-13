import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Productor } from '../models/productor';
import { Response } from '../models/response';
import { Lote } from '../models/lote';
import { ProductorEdit } from '../models/productoredit';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json',
  })
} 


@Injectable({
  providedIn: 'root'
})


export class ApiProductorService {


   url = environment.apiUrl + "/catalogoproductores"

  constructor(
    private _http: HttpClient
  ) { 
    
  }

  getProductores(): Observable<Response> {
    
    return this._http.get<Response>(this.url);
  }

  addProductor(productor: Productor): Observable<Response> {
    return this._http.post<Response>(this.url, productor, httOption)
  }

  deleteProductor(productor: string):  Observable<Response> {
    return this._http.delete<Response>(`${this.url}/${productor}`);
}

  modifyLote(productor: string, lote: Lote, modify: string): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/${modify}/${productor}`, lote);
  }

  getListaProductores() : any {
    return this._http.get<any>(environment.apiUrl + "/listaproductores");
  }



  getListaInactiveProductores(): any {
    return this._http.get<any>(environment.apiUrl + "/listainactivaproductores");
  }


  editProductor(codigo: string, productor: ProductorEdit): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/modificar/${codigo}`, productor);
  }




}
