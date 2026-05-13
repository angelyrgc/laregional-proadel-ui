import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Cliente } from "src/app/models/clientes";
import { LimiteCredito } from "src/app/models/limitecredito";
import { PrecioProducto } from "src/app/models/precioproducto";
import { InsumoEdit, ProductoEdit } from "src/app/models/productoedit";
import { ApiClienteService } from "src/app/services/api-cliente.service";
import { ApiProductosService } from "src/app/services/api-productos.service";

@Component({
    templateUrl: 'precioproductodialog.component.html',
    styleUrls: ['precioproductodialog.component.scss'],
    standalone: false
})

export class PrecioProductoDialog implements OnInit {

    public productos!: any;
    public codigo!: string;
    public precio!: string;
    isLoading!:boolean;

    constructor(
        public dialogRef : MatDialogRef<PrecioProductoDialog>,
        public apiProducto: ApiProductosService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {
        this.isLoading = true;
        setTimeout(() => {
            this.getProducto();
            this.isLoading = false;
        }, 500);
       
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

        const precio: ProductoEdit = {
            Unidad: 'kilo',
            Precio: Number(this.precio),
            Descripcion: '',
            PrecioCarga: 0,
            PrecioDescarga: 0,
            PrecioCargaDescarga: 0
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