import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { DeletecreditoComponent } from '../Módulos/Clientes/Crédito/deletecredito/deletecredito.component';
import { SearchcreditoComponent } from '../Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { ApiGastoService } from '../services/api-gasto.service';
import { ApiPagoTransporteService } from '../services/api-pago-transporte.service';
import { ApiRentasService } from '../services/api-rentas.service';
import { ApiTransferenciasService } from '../services/api-transferencias.service';
import { TipoNotaService } from '../services/tipo-nota.service';
import { DataserviceService } from '../services/dataservice.service';

@Component({
    selector: 'app-searchtransferencias',
    templateUrl: './searchtransferencias.component.html',
    styleUrls: ['./searchtransferencias.component.scss'],
    standalone: false
})
export class SearchtransferenciasComponent implements OnInit {

  constructor(
    private tipoNota: TipoNotaService,
    private dialogSearch: MatDialog,
    private apiTransferencias: ApiTransferenciasService,
    private _route: Router,
    private snackBar: MatSnackBar,
    private searchData: DataserviceService

  ) { }

  folio!: number;
  conceptoDiverso!: string;
  fecha!: string;
  codigo!:string;
  estado!: string;
  montoAbono!: number;
  formaPago!: string;
  bancoOrigen!: string;
  bancoDestino!: string;
  person!:string;
  data!:any;
  isLoading!: boolean;
  nota!: any;
  responsable = localStorage.getItem('usuario')!;
    
  ngOnInit(): void {

    this.nota = this.searchData.dato;

    this.data = this.nota.datos;
    this.folio = this.nota.folio;
    this.arrangeData(this.data);
  
  }

  volver() {
    this._route.navigate(['/transferencias'])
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
      this.apiTransferencias.modifyTransferencias(this.folio, this.responsable).subscribe((desc: any)=> {
        this.confirmDelete(desc.exito);
        })
        this.isLoading = false;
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
        this.bancoDestino = item.bancoDestino;
        this.bancoOrigen = item.bancoOrigen;
        this.estado = item.estado;
        this.conceptoDiverso = item.conceptoDiverso;
        this.montoAbono = item.importe;
      }
    }
        

}
