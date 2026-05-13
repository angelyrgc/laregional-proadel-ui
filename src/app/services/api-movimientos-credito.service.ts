import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Response } from '../models/response';

@Injectable({
  providedIn: 'root'
})
export class ApiMovimientosCreditoService {

  url = environment.apiUrl + '/credito';
  

  constructor(
    private _http: HttpClient
  ) { }

  getMovimientosCredito(): Observable<Response> {
    return this._http.get<Response>(this.url);
  }

  getFoliosCredito() : any {
    return this._http.get<any>(this.url);
  }

  

}
