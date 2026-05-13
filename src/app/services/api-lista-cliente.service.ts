import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiListaClienteService {

  url = environment.apiUrl 

  constructor(
    private _http: HttpClient
  ) { }

  getListaClientes(): any {
    return this._http.get<any>(this.url + "/listaclientes");
  }

  getInactiveListaClientes(): any {
    return this._http.get<any>(this.url + "/listainactivoclientes");
  }

}
