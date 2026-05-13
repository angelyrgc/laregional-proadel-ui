import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Response } from '../models/response';
import { Lote } from '../models/lote';
import { TemporadaInicial } from '../models/temporadainicial';
import { CorteTemporada } from '../models/cortetemporada';
import { CargaMasiva } from '../models/cargamasiva';
import { CargaMasivaInsumoCredito } from '../models/cargamasivainsumocredito';
import { CargaMasivaPagoProd } from '../models/cargamasivapagoprod';

const httOption = {
  headers: new HttpHeaders({
    'Contend-Type': 'application/json'
  })
} 

@Injectable({
  providedIn: 'root'
})
export class ApiGeneralDataService {

  
  url = environment.apiUrl
  
  constructor(
    private _http: HttpClient
  ) {}

  downloadTemplate(): Observable<Blob> {
    return this._http.get(this.url + "/plantillas/plantillaLogistica", { responseType: 'blob' });
  }

  clearData(): Observable<Response> {
    return this._http.get<Response>(this.url + "/cargamasiva" )
  }

  clearDataAbonoProd() :Observable<Response> {
    return this._http.get<Response>(this.url + "/cargamasivapagoproducto" )
  }

  clearDataBancos(): Observable<Response> {
    return this._http.get<Response>(this.url + "/cargamasivabancos" )
  }

  clearDataProductores(): Observable<Response> {
    return this._http.get<Response>(this.url + "/cargamasivaproductores" )
  }



  actualizarTemporada(temporada: string): Observable<Response> {
    console.log(temporada);
    return this._http.patch<Response>(`${this.url}/nuevatemporada/productor/${temporada}`, temporada);

  }

  getTemporadas(): Observable<Response> {
  
    return this._http.get<Response>(this.url + "/temporadasdata")
  }

  actualizarAlmacen(temporada: string): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/nuevatemporada/almacen/${temporada}`, temporada)
  }

  getFolio(tipoNota: string): any {
   
    return this._http.get<any>(this.url + `/Folionota${tipoNota}`);
  }

  getLastTemporada(): Observable<Response> {
    return this._http.get<Response>(this.url + "/cortetemporada");
  }

  postTemporada(codigo: number, temporada: CorteTemporada): Observable<Response> {
    return this._http.patch<Response>(`${this.url}/cortetemporada/${codigo}`, temporada)
  }

  newTemporada(temporada: TemporadaInicial) {
    return this._http.post<Response>(this.url + "/cortetemporada", temporada, httOption)
  }


  getListaInsumos() : any {
    return this._http.get<any>(this.url + "/listainsumos");
  }

  getListaInactiveInsumos(): any {
    return this._http.get<any>(this.url + "/listainactivainsumos");
  }

  getListaProveedores(): any {
    return this._http.get<any>(this.url + "/listaproveedores");
  }


  getListaInactiveProveedores(): any {
    return this._http.get<any>(this.url + "/listainactivaproveedores");
  }


  getListaTransportistas():any {
    return this._http.get<any>(this.url + "/listatransportistas")

  }

  getListaInactiveTransportistas():any {
    return this._http.get<any>(this.url + "/listainactivatransportistas")

  }

  getListaBancos():any {
    return this._http.get<any>(this.url + "/listabancos")
  }

  getListaInactiveBancos():any {
    return this._http.get<any>(this.url + "/listainactivabancos")
  }

  getListaPrestatarios(): any {
    return this._http.get<any>(this.url + "/listaprestatarios")
  }

  getListaInactivePrestatarios(): any {
    return this._http.get<any>(this.url + "/listainactivaprestatarios")
  }

  getListaGastos(): any {
    return this._http.get<any>(this.url + "/listagastos")
  }

  getListaInactiveGastos(): any {
    return this._http.get<any>(this.url + "/listainactivagastos")
  }

  generateExcelFile(reporte: any): Observable<Response> {
    return this._http.post<Response>(this.url + "/reportfactory",reporte,httOption);
  }

  getCatalogos(catalogo: string): Observable<Response> {
    return this._http.get<Response>(this.url + catalogo)
  }

  uploadFile(file: any): Observable<Response> {
    return this._http.post<Response>(this.url + "/controllogistica/upload", file)
  }

  uploadAbonoProdFile(file: any): Observable<Response> {
    return this._http.post<Response>(this.url + "/controlpagoproducto/upload", file)
  } 

  getUploadFile():  Observable<Response> {
    return this._http.get<Response>(this.url + "/controllogistica");
  }

  
  getUploadAbonoProdFile():  Observable<Response> {
    return this._http.get<Response>(this.url + "/controlpagoproducto");
  }

  uploadProductorFile(file: any): Observable<Response> {
    return this._http.post<Response>(this.url + "/controlproductores/upload", file)
  }

  getProductoresUploadFile():  Observable<Response> {
    return this._http.get<Response>(this.url + "/controlproductores");
  }


  saveCargaMasiva(cargaMasiva: CargaMasiva): Observable<Response> {
    return this._http.post<Response>(this.url + "/cargamasiva",cargaMasiva, httOption);
  }

  saveCargaMasivaProd(cargaMasiva: CargaMasivaPagoProd): Observable<Response> {
    return this._http.post<Response>(this.url+ "/cargamasivapagoproducto",cargaMasiva,httOption)
  }

  saveCargaMasivaInsumoCredito(cargaMasiva: CargaMasivaInsumoCredito): Observable<Response> {
    return this._http.post<Response>(this.url + "/cargamasivaproductores",cargaMasiva, httOption);
  }


  uploadFileBancos(file: any): Observable<Response> {
    return this._http.post<Response>(this.url + "/controlbancos/upload", file)
  }

  getUploadFileBancos():  Observable<Response> {
    return this._http.get<Response>(this.url + "/controlbancos");
  }

  saveCargaMasivaBancos(): Observable<Response> {
    return this._http.post<Response>(this.url + "/cargamasivabancos", httOption);
  }

  saveCargaMasivaAbono(): Observable<Response> {
    return this._http.post<Response>(this.url, "/cargamasivapagoproducto", httOption)
  }

}
