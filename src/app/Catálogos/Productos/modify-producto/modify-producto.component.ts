import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Producto } from 'src/app/models/producto';
import { ApiCatalogoManiobrasService } from 'src/app/services/api-catalogo-maniobras.service';
import { ApiProductosService } from 'src/app/services/api-productos.service';
import { NewProductoDialog } from '../newproductodialog/newproductodialog.component';
import { ProductorEdit } from 'src/app/models/productoredit';
import { PrecioProducto } from 'src/app/models/precioproducto';
import { InsumoEdit, ProductoEdit } from 'src/app/models/productoedit';

@Component({
    selector: 'app-modify-producto',
    templateUrl: './modify-producto.component.html',
    styleUrls: ['./modify-producto.component.scss'],
    standalone: false
})
export class ModifyProductoComponent {

  public codigo!: string;
  public descripcion: string = '';
  public precio: number = 0;
  public unidad: string = '';
  public precioDescarga: number = 0;
  public precioCarga: number = 0;
  public precioCargaDescarga: number = 0;
  private temporada: number = new Date().getFullYear();
  public responsable: string = '';
  isLoading!:boolean;
  public productos!: any;
  public dataProducto!: any;


  constructor(
      public dialogRef : MatDialogRef<ModifyProductoComponent>,
      public apiProducto: ApiProductosService,
      public snackBar: MatSnackBar,
      public apiManiobra: ApiCatalogoManiobrasService
      
  ) {
    this.getProductos();
  }

  close() {
      this.dialogRef.close();
  }

  getData() {
    this.isLoading = true;
    this.apiProducto.getProducto().subscribe((desc: any)=> {

          this.dataProducto = desc.data.filter((c: any) => c.codigo === this.codigo);
          this.unidad = this.dataProducto[0].unidad
          this.precio = this.dataProducto[0].precio
          this.descripcion = this.dataProducto[0].descripcion
          this.precioCarga = this.dataProducto[0].precioCarga
          this.precioDescarga = this.dataProducto[0].precioDescarga
          this.precioCargaDescarga = this.dataProducto[0].precioCargaDescarga
          this.isLoading = false;
          
        })    

  }

  
  getProductos() {
    this.apiProducto.getProducto().subscribe(response => {
        this.productos = response.data;
    })
}

  addProducto() {

      this.isLoading = true;

      if (this.codigo === '' || this.codigo === '0' || this.codigo === undefined) {
          window.alert("Ingresa un código válido")
          this.isLoading = false;
      }
      

      else {

          
          const producto: ProductoEdit = {
              Unidad: this.unidad,
              Precio: this.precio,
              Descripcion: this.descripcion,
              PrecioCarga: this.precioCarga,
              PrecioDescarga: this.precioDescarga,
              PrecioCargaDescarga: this.precioCargaDescarga
          };
  
          this.apiProducto.modifyProducto(this.codigo, producto).subscribe(response => {
              if(response.exito === 1) {
                  this.dialogRef.close();
                  window.alert("Producto Modificado")
                  this.isLoading = false;
              }
              else if (response.exito === 0) {
                  window.alert("Ocurrió un error, intenta más tarde")
                  this.isLoading = false;
                  
              }
          })
      
      }



  }


}
