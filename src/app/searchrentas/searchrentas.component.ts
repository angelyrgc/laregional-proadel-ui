import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { DeletecreditoComponent } from '../Módulos/Clientes/Crédito/deletecredito/deletecredito.component';
import { SearchcreditoComponent } from '../Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { ApiGastoService } from '../services/api-gasto.service';
import { ApiPagoTransporteService } from '../services/api-pago-transporte.service';
import { ApiRentasService } from '../services/api-rentas.service';
import { TipoNotaService } from '../services/tipo-nota.service';
import { DataserviceService } from '../services/dataservice.service';

@Component({
    selector: 'app-searchrentas',
    templateUrl: './searchrentas.component.html',
    styleUrls: ['./searchrentas.component.scss'],
    standalone: false
})
export class SearchrentasComponent implements OnInit {
  

  constructor(

    private tipoNota: TipoNotaService,
    private dialogSearch: MatDialog,
    private apiRentas: ApiRentasService,
    private apiPagoTransporte: ApiPagoTransporteService,
    private _route: Router,
    private snackBar: MatSnackBar,
    private apiGastos: ApiGastoService,
    private dataSearch: DataserviceService

  ) { }


  folio!: number;
  conceptoDiverso!: string;
  fecha!: string;
  codigo!:string;
  estado!: string;
  montoAbono!: number;
  formaPago!: string;
  banco!: string;
  person!:string;
  data!:any;
  nota!: any;
  modulo!: string;
 responsable = localStorage.getItem('usuario')!;
  isLoading!: boolean;
    
  ngOnInit(): void {

    this.nota = this.dataSearch.dato;
    this.person = this.nota.person;
    this.modulo = this.nota.title;
    this.data = this.nota.datos;
    this.folio = this.nota.folio;

    this.arrangeData(this.data);
  
  }

  volver() {
    switch(this.nota.title) {
      case "RENTAS": {
        this._route.navigate(['/rentas'])
        break;
      }
      case "PAGO DE TRANSPORTE": {
        this._route.navigate(['/pagotransporte'])
        break;
      }
      case "GASTOS": {
        this._route.navigate(['/gasto'])
        break;
      }
    }
  }

  openDeleteDialog() {
    const dialogDeleteCredito = this.dialogSearch.open(DeletecreditoComponent, {
      width: '300',
    });
    dialogDeleteCredito.afterClosed().subscribe(result => {
      console.log(result);
      if (result === 1) {
        this.deleteFolio();
        this.volver();
      }
      else if (result === 0) {
        window.alert("Ocurrió un error, contacta a soporte")
      }
    })
  }

  deleteFolio() {

    this.isLoading = true;
    setTimeout(() => {

      switch(this.nota.title) {
        case "RENTAS": {
          this.apiRentas.modifyRentas(this.nota.folio, this.responsable).subscribe((desc: any)=> {
            this.confirmDelete(desc.exito);
            })
            this.isLoading = false;
          
          break;
        }
        case "PAGO DE TRANSPORTE": {
          this.apiPagoTransporte.modifyPagoTransporte(this.nota.folio, this.responsable).subscribe((desc: any)=> {
            this.confirmDelete(desc.exito);
            })
            this.isLoading = false;
          break;
          }
          case "GASTOS": {
            this.apiGastos.modifyGasto(this.nota.folio, this.responsable).subscribe((desc: any)=> {
              this.confirmDelete(desc.exito);
              })
              this.isLoading = false;
            break;
          
            }
        }
      
    }, 500);
    
    }
    

    confirmDelete(exito: number) {

      if (exito === 1) {
        window.alert("Nota eliminada")
      }
      else if (exito === 0) {
        window.alert("Ocurrió un error, contacta a soporte")
      }
    }



 

 

  arrangeData(info: any) {

    for (let item of info) {
      this.folio = item.folio;
      this.fecha = item.fecha;
      this.formaPago = item.formaDePago;

      if (this.nota === "GASTOS") {
        this.banco = item.retiradoDe
      }
      else {
        this.banco = item.banco;
      }
  
      this.montoAbono = item.importe;
      this.estado = item.estado;


      if (this.nota === "RENTAS") {
        this.codigo = item.propiedad;
      }

      else if (this.nota === "PAGO DE TRANSPORTE") {
        this.codigo = item.lineaTransportista;
      }
      
      else if (this.nota === "GASTOS") {
        this.codigo = item.destino;
      }

      this.conceptoDiverso = item.conceptoDiverso;
    }

  }





}
