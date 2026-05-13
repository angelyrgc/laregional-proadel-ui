import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Response } from '../models/response';

@Injectable({
  providedIn: 'root'
})
export class ApiListaProductoService {


 url = environment.apiUrl

 constructor(
    private _http: HttpClient
  ) { }

  getListaProductos(): any {
    return this._http.get<any>(this.url + "/listaproductos");
  }

  getInactiveListaProductos(): any {
    return this._http.get<any>(this.url + "/listainactivaproductos");
  }

}
