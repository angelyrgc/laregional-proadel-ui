import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PrecioProducto } from 'src/app/models/precioproducto';
import { ApiInsumosService } from 'src/app/services/api-insumos.service';

@Component({
    selector: 'app-precioinsumodialog',
    templateUrl: './precioinsumodialog.component.html',
    styleUrls: ['./precioinsumodialog.component.scss'],
    standalone: false
})
export class PrecioinsumodialogComponent {
  public productos!: any;
  public codigo!: string;
  public precio!: string;
  isLoading!: boolean;
  unidad!: string;

  constructor(
      public dialogRef : MatDialogRef<PrecioinsumodialogComponent>,
      public apiProducto: ApiInsumosService,
      public snackBar: MatSnackBar,
      
  ) {}


  ngOnInit(): void {

      this.getProducto();
    }

  close() {
      this.dialogRef.close();
  }

  getProducto() {
    
      this.apiProducto.getProducto().subscribe(response => {
          this.productos = response.data;
      })
  }


  modifyPrecio() {

    this.isLoading = true;

      if (this.codigo === '' || this.codigo === undefined) {
          window.alert("Ingresa un cliente válido")
          this.isLoading = false;
      }

      else if (Number(this.precio) < 0 || this.precio === '' || this.precio === undefined) {
          window.alert("Este precio no es válido")
          this.isLoading = false;

      } 

      else {

      const precio: PrecioProducto = {
        unidad: this.unidad,
          precio: this.precio
      }

      this.apiProducto.modifyProducto(this.codigo, precio).subscribe(res => {
          if(res.exito === 1) {
              this.dialogRef.close();
              window.alert("Precio modificado")
              this.isLoading = false;
          }
          else if (res.exito === 0) {
              window.alert("Este producto no existe")
              this.isLoading = false;
              
          }
          
      })
  }

  }
}
