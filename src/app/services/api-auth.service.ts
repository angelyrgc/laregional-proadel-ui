import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';
import { Response } from '../models/response';
import { Usuario } from '../models/usuario';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';

const httpOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
};

@Injectable({
  providedIn: 'root'
})
export class ApiAuthService {

  hidden!: number;
  usuario!: any;
  token!: any;
  url : string = environment.apiUrl + '/usuario/login';
  private usuarioSubject!: BehaviorSubject<Usuario>;
  date = new Date().toISOString().slice(0, 10);


  public get usuarioData(): Usuario {

    return this.usuarioSubject.value;

  }

  constructor(private _http: HttpClient) {

    let userInfo = localStorage.getItem('token') as string;
    this.usuarioSubject = new BehaviorSubject<Usuario>(JSON.parse(JSON.stringify(userInfo)));
    let lastDate = localStorage.getItem('fecha') as string;


    if (lastDate != this.date) {
      localStorage.clear();
      
    }



   }


  login(Usuario: string, Contraseña: string): Observable<Response> {
    return this._http.post<Response>(this.url, {Usuario,Contraseña}, httpOption).pipe(
      map(res => {
        if(res.exito === 1) {
          this.usuario = res.data;
          localStorage.setItem('token',this.usuario.token);
          localStorage.setItem('usuario',this.usuario.usuario);
          localStorage.setItem('fecha', this.date);
          this.usuarioSubject.next(this.usuario);
        } 
        return res;
      })
    );
  }

  logout() {

    localStorage.removeItem('usuario');
    this.usuarioSubject.next(null!);
  }
}
