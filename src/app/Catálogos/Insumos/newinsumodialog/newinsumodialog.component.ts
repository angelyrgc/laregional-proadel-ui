import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Insumo } from 'src/app/models/insumo';
import { Producto } from 'src/app/models/producto';
import { ApiCatalogoManiobrasService } from 'src/app/services/api-catalogo-maniobras.service';
import { ApiInsumosService } from 'src/app/services/api-insumos.service';

@Component({
    selector: 'app-newinsumodialog',
    templateUrl: './newinsumodialog.component.html',
    styleUrls: ['./newinsumodialog.component.scss'],
    standalone: false
})
export class NewinsumodialogComponent {

  public codigo!: string;
  public descripcion: string = '';
  public precio: number = 0;
  public unidad: string = '';
  public precioDescarga: number = 0;
  public precioCarga: number = 0;
  public precioCargaDescarga: number = 0;
  public temporada: string = '';
  public responsable: string = '';
  isLoading! : boolean;

  constructor(
      public dialogRef : MatDialogRef<NewinsumodialogComponent>,
      public apiProducto: ApiInsumosService,
      public snackBar: MatSnackBar,
      public apiManiobra: ApiCatalogoManiobrasService
      
  ) {}

  close() {
      this.dialogRef.close();
  }

  addProducto() {

    this.isLoading = true;

      if (this.codigo === '' || this.codigo === '0' || this.codigo === undefined) {
          window.alert("Ingresa un código válido")
          this.isLoading = false;
      }
      

      else {

          const insumo: Insumo = {
            codigo: this.codigo,
            descripcion: this.descripcion,
            unidad: this.unidad,
            precio: this.precio,
            entradasDevInsumo: 0,
            salidasInsumoCredito: 0,
            salidasInsumoContado: 0,
            inventarioInicial: 0,
            estado: 'ACTIVO'
          };
  
          this.apiProducto.addProducto(insumo).subscribe(response => {
              if(response.exito === 1) {
                  this.dialogRef.close();
                  window.alert("Insumo nuevo agregado")
                  this.isLoading = false;
                 
              }
              else if (response.exito === 0) {
                  window.alert("Este insumo ya existe")
                  this.isLoading = false;
                  
              }
          })
      
      }



  }

}
