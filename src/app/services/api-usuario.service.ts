import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Response } from '../models/response';

@Injectable({
  providedIn: 'root'
})
export class ApiUsuarioService {

  url = environment.apiUrl + '/usuario';
  
  constructor(
    private _http: HttpClient

  ) { }

  getUsuarios(): Observable<Response> {
      return this._http.get<Response>(this.url);
  }
}


