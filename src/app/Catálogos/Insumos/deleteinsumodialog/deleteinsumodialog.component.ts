import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiCatalogoManiobrasService } from 'src/app/services/api-catalogo-maniobras.service';
import { ApiInsumosService } from 'src/app/services/api-insumos.service';

@Component({
    selector: 'app-deleteinsumodialog',
    templateUrl: './deleteinsumodialog.component.html',
    styleUrls: ['./deleteinsumodialog.component.scss'],
    standalone: false
})
export class DeleteinsumodialogComponent {

  public productos!: any;
  public codigo!: string;
  isLoading!: boolean;

  constructor(
      public dialogRef : MatDialogRef<DeleteinsumodialogComponent>,
      public apiProductos: ApiInsumosService,
      public snackBar: MatSnackBar,
      public apiManiobraProducto: ApiCatalogoManiobrasService
      
  ) {}


  ngOnInit(): void {
      this.getProductos();
    }

  close() {
      this.dialogRef.close();
  }

  getProductos() {
    this.isLoading = true;
    setTimeout(() => {
      this.apiProductos.getProducto().subscribe(response => {
        this.productos = response.data;
    })
    this.isLoading = false;
    }, 500);
     
  }

  deleteCliente() {

    this.isLoading = true;
      if (this.codigo === undefined || this.codigo === '') {
          window.alert("Selecciona un código")
          this.isLoading = false;
      }
      else {
          
      this.apiProductos.deleteProducto(this.codigo).subscribe(res => {
          if(res.exito === 1) {

              window.alert("Insumo eliminado")
              this.dialogRef.close();
              this.isLoading = false;

          }
          else if (res.exito === 0) {
              window.alert("Ocurrió un error")
              this.isLoading = false;
              
          }
          else if (res.exito === 2) {
              window.alert("Este insumo no se puede eliminar porque tiene existencias.")
              this.dialogRef.close();
              this.isLoading = false;
          }
      })
      }

  

  }


}
