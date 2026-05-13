import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { PreciosManiobras } from "src/app/models/preciosManiobras";
import { ApiCatalogoManiobrasService } from "src/app/services/api-catalogo-maniobras.service";
import { ApiProductosService } from "src/app/services/api-productos.service";

@Component({
    templateUrl: 'modifymaniobrasdialog.component.html',
    standalone: false
})

export class ModifyManiobrasDialog implements OnInit {

    public precioCarga!: any;
    public precioDescarga!: any;
    public precioCargaDescarga!: any;
    public codigo!: string;
    public productos!: any;
    isLoading!:boolean;

    constructor(
        public dialogRef : MatDialogRef<ModifyManiobrasDialog>,
        public apiManiobra: ApiProductosService,
        public apiProducto: ApiProductosService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {
        this.isLoading = true;
        setTimeout(() => {
            this.getProductos();
            this.isLoading = false;
        }, 500);

      }

    close() {
        this.dialogRef.close();
    }

    getProductos() {
        this.apiProducto.getProducto().subscribe(response => {
            this.productos = response.data;
        })
    }


    modifyPrecios() {

        this.isLoading = true;

        if (this.codigo === '' || this.codigo === undefined) {
            window.alert("Ingresa un producto válido")
            this.isLoading = false;
        }

        else if (Number(this.precioCarga) < 0 || this.precioCarga === '' || this.precioCarga === undefined) {
            window.alert("Este precio de carga no es válido")
            this.isLoading = false;
        } 

        else if (Number(this.precioCargaDescarga) < 0 || this.precioCargaDescarga === '' || this.precioCargaDescarga === undefined) {
            window.alert("Este precio de carga y descarga no es válido")
            this.isLoading = false;
        }

        else if (Number(this.precioDescarga) < 0 || this.precioDescarga === '' || this.precioDescarga === undefined) {
            window.alert("Este precio de descarga no es válido")
            this.isLoading = false;
        }

        else {

        const precio: PreciosManiobras = {
            precioCarga: this.precioCarga,
            precioCargaDescarga: this.precioCargaDescarga,
            precioDescarga: this.precioDescarga
        }

        this.apiProducto.modifyPrecio(precio, this.codigo).subscribe((res : any) => {
           
                this.dialogRef.close();
                window.alert("Precios de maniobras modificados")
                this.isLoading = false;

        })
    }

    }
}