import { Component, OnInit } from '@angular/core';
import { DeletecreditoComponent } from '../Módulos/Clientes/Crédito/deletecredito/deletecredito.component';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { TipoNotaService } from '../services/tipo-nota.service';
import { ApiCribasService } from '../services/api-cribas.service';
import { SearchcreditoComponent } from '../Módulos/Clientes/Crédito/searchcredito/searchcredito.component';

@Component({
    selector: 'app-searchcribas',
    templateUrl: './searchcribas.component.html',
    styleUrls: ['./searchcribas.component.scss'],
    standalone: false
})


export class SearchcribasComponent implements OnInit {


  folio!: number;
  productor!: string;
  today!: string;
  isLoading!: boolean;
  sacos!: number;
  cantidad!: number;
  kgsTotales!: number;
  kgsSaco!: number;
  precio!: number;
  importe!: number;
  data!: any;
  estado!: string;


  constructor(
    private tipoNota: TipoNotaService,
    private dialogSearch: MatDialog,
    private apiCribas: ApiCribasService,
    private _route: Router,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.openDialog();

  }

  openDialog() {
    const dialogNewCredito = this.dialogSearch.open(SearchcreditoComponent, {
      width: '300',
    });

    dialogNewCredito.afterClosed().subscribe(result => {
      
        this.apiCribas.getFolio();
        this.folio = result;

        if (this.folio === undefined) {
         this._route.navigate(['/criba']);
              
        } else {this.searchFolio();}
        
      })
    
  

    }

    validateFolio(info: any ) {
      if(info.length === 0 ) {
          window.alert("Este folio no existe")
          }
      else { 
      this.arrangeData(info);
          }
      }

      arrangeData(info: any) {

        for (let item of info) {
          this.folio = item.folio;
          this.sacos = item.sacos;
          this.cantidad = item.kgsSaco;
          this.kgsTotales = item.kgsTotal;
          this.estado = item.estado;
          this.importe = item.importe;
          this.precio = item.precioCriba;
          this.productor = item.cliente;
          this.today = item.fecha;

          
          
        }
      }

    searchFolio() {
      this.isLoading = true;
      setTimeout(() => {
        this.apiCribas.findCobranza().subscribe((desc: any)=> {
          this.data = desc.filter((x: any)=> x.folio === Number(this.folio));
          this.validateFolio(this.data);
        })
        this.isLoading = false;
      }, 500);
     }

  openDeleteDialog() {
    const dialogDeleteCredito = this.dialogSearch.open(DeletecreditoComponent, {
      width: '300',
    });
    dialogDeleteCredito.afterClosed().subscribe(result => {
      console.log(result);
      if (result === 1) {
        this.deleteFolio();
      }
      else if (result === 0) {
        window.alert("Ocurrió un error, contacta a soporte")
      }
    })
  }

  deleteFolio() {
    this.isLoading = true;
    setTimeout(() => {
      this.apiCribas.modifyCobranza(this.folio).subscribe((desc: any)=> {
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


}
