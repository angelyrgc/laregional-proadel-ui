import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Filter } from '../models/filter';
import { ReportResponse } from '../models/reportresponse';


const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})

export class ApiReportesClientesService {
  
    url = environment.apiUrl;

    constructor(
      private _http: HttpClient
    ) { }
  
    getData(filters: Filter, catalogo: string): Observable<ReportResponse> {
      return this._http.post<ReportResponse>(this.url + catalogo, filters, httOption);
    }

  


  }

