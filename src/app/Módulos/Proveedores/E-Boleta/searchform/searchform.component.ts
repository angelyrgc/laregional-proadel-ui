import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Route, Router } from '@angular/router';
import { DeletecreditoComponent } from 'src/app/Módulos/Clientes/Crédito/deletecredito/deletecredito.component';
import { ApiEBoletaService } from 'src/app/services/api-eboleta.service';
import { ApiManiobrasService } from 'src/app/services/api-maniobras.service';
import { ApiTransporteService } from 'src/app/services/api-transporte.service';
import { SearchBoletaDialogComponent } from '../searchboletadialog/searchboletadialog.component';

@Component({
    selector: 'app-searchform',
    templateUrl: './searchform.component.html',
    styleUrls: ['./searchform.component.scss'],
    standalone: false
})
export class SearchformComponent implements OnInit {

  folio!: number;
  boletaData!: any;
  transporteData!: any;
  FECHA!: string;
  boletaNota!: any;

  isLoading!: boolean;
  

  constructor(
    private dialogSearch: MatDialog,
    private apiBoleta: ApiEBoletaService,
    private apiTransporte: ApiTransporteService,
    private _route: Router,
    private snackBar: MatSnackBar,
    private apiManiobras: ApiManiobrasService

  ) { }

  ngOnInit(): void {
    this.openDialog();
  }

  openDialog() {
    const dialogNewCredito = this.dialogSearch.open(SearchBoletaDialogComponent, {
      width: '300',
    });

    dialogNewCredito.afterClosed().subscribe(result => {

      if(result === undefined || result === 0 || result === null || result === '') {
        this._route.navigate(['/eboleta'])
      }
      else {
        this.apiBoleta.getEBoleta();
        this.apiTransporte.getTransporte();
      this.folio = result;
      this.searchBoleta(this.folio);
      this.searchTransporte(this.folio);
      }

      })
     
  }

  searchBoleta(folio: number) {
    this.apiBoleta.findEBoleta().subscribe((desc: any)=> {
      this.boletaData = desc.filter((x: any)=> x.folio === Number(folio));

      console.log(this.boletaData);

    })
  }

  searchTransporte(folio: number) {
    console.log(this.folio);
    this.apiTransporte.findTransporte().subscribe((desc: any)=> {
      this.transporteData = desc.filter((x: any)=> x.folio === Number(folio));
      console.log(this.transporteData);
      
    })
  
  }

  openDeleteDialog() {
    const dialogDeleteCredito = this.dialogSearch.open(DeletecreditoComponent, {
      width: '300',
    });


    dialogDeleteCredito.afterClosed().subscribe(result => {
      console.log(result);
      if (result === 1) {
        this.deleteManiobra();
      }
      else if (result === 0) {
        
      }
    })
  }
  
  deleteManiobra() {
    this.apiManiobras.modifyManiobra(this.folio, "E-BOLETA").subscribe((r) => {
      if (r.exito === 1) {
       
      }
      else {
        window.alert("Ocurrió un error")
      }
    })

    this.deleteNota();
  }
  
  deleteNota() {
    this.apiBoleta.modifyEBoleta(this.folio).subscribe((r) =>{
      if (r.exito === 1) {
      
      }
      else {
        window.alert("Ocurrió un error")
      }
    })

    this.deleteTransporte();
  }

  deleteTransporte() {
    this.apiTransporte.modifyTransporte(this.folio).subscribe((r) =>{
      if (r.exito === 1) {
        window.alert("Nota eliminada")
      }
      else {
        window.alert("Ocurrió un error")
      }
    })
  }


}
