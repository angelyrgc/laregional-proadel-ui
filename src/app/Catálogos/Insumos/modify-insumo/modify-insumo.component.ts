import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ClientEdit } from 'src/app/models/clientedit';
import { PrecioProducto } from 'src/app/models/precioproducto';
import { InsumoEdit } from 'src/app/models/productoedit';
import { ApiCatalogoManiobrasService } from 'src/app/services/api-catalogo-maniobras.service';
import { ApiInsumosService } from 'src/app/services/api-insumos.service';

@Component({
    selector: 'app-modify-insumo',
    templateUrl: './modify-insumo.component.html',
    styleUrls: ['./modify-insumo.component.scss'],
    standalone: false
})
export class ModifyInsumoComponent {

  constructor(
    public dialogRef : MatDialogRef<ModifyInsumoComponent>,
    public apiProducto: ApiInsumosService,
    public snackBar: MatSnackBar,
    public apiManiobra: ApiCatalogoManiobrasService
    
) { this.getProductos();
}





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
  public dataCliente!: any;
  public productos!: any;

  getProductos() {
    this.isLoading = true;
    setTimeout(() => {
      this.apiProducto.getProducto().subscribe(response => {
        this.productos = response.data;
    })
    this.isLoading = false;
    }, 500);
     
  }

  close() {
      this.dialogRef.close();
  }

  addProducto() {
    this.isLoading = true;
    const cliente: InsumoEdit = {
      Descripcion: this.descripcion,
      Unidad: this.unidad,
      Precio: this.precio
    }
       
      

    this.apiProducto.editProducto(this.codigo, cliente).subscribe(response => {
        if(response.exito === 1) {
            this.dialogRef.close();
            window.alert("Insumo modificado")
            this.isLoading = false;
        }
        else if (response.exito === 0) {
            window.alert("Ocurrió un error, intentalo más tarde")
            this.isLoading = false;
            
        }
    })


} 


getData() {
  this.isLoading = true;
  this.apiProducto.getProducto().subscribe((desc: any)=> {

        this.dataCliente = desc.data.filter((c: any) => c.codigo === this.codigo);
        this.descripcion = this.dataCliente[0].descripcion
        this.unidad = this.dataCliente[0].unidad
        this.precio = this.dataCliente[0].precio

        this.isLoading = false;
        
      })    
}




}