import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LimiteCredito } from 'src/app/models/limitecredito';
import { Lote } from 'src/app/models/lote';
import { ApiProductorService } from 'src/app/services/api-productor.service';
import { ApiProductosService } from 'src/app/services/api-productos.service';

@Component({
    selector: 'app-modifylotedialog',
    templateUrl: './modifylotedialog.component.html',
    styleUrls: ['./modifylotedialog.component.scss'],
    standalone: false
})
export class ModifylotedialogComponent {

  public clientes!: any;
  public codigo!: string;
  public limite!: string;
  public lote!: string;
 isLoading: boolean = false;
 public catalogoP!: any;

  constructor(
      public dialogRef : MatDialogRef<ModifylotedialogComponent>,
      public apiCliente: ApiProductorService,
      public snackBar: MatSnackBar,
      public apiProductos: ApiProductosService
      
  ) {}


  ngOnInit(): void {
      this.getClientes();
      this.getProductos();
      
    }

  close() {
      this.dialogRef.close();
  }

  getClientes() {
   
      this.apiCliente.getListaProductores().subscribe((response : any) => {
          this.clientes = response;
        
      })

  }


  modifyLimite() {

    this.isLoading = true;

      if (this.codigo === '' || this.codigo === undefined) {
          window.alert("Ingresa un productor válido")
          this.isLoading = false;
      }

      else if ((this.lote) === ' '  || this.lote === undefined) {
          window.alert("Este lote no es válido")
          this.isLoading = false;

      } 

      else {

        const lote: Lote = {
            lote: this.lote
        }

      this.apiCliente.modifyLote(this.codigo,lote, 'lote').subscribe(res => {
          if(res.exito === 1) {
              this.dialogRef.close();
              window.alert("Lote modificado")
              this.isLoading = false;
          }
          else if (res.exito === 0) {
              window.alert("Este productor no existe")
              this.isLoading = false;
              
          }
      })
  }

  }

  getProductos() {
    this.isLoading = true;
    
    this.apiProductos.getProductoDisponible().subscribe(response => {
        this.catalogoP = response.data;
        
        this.isLoading = false;
    })

}
}
