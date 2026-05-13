import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Cliente } from "src/app/models/clientes";
import { ApiCatalogoManiobrasService } from "src/app/services/api-catalogo-maniobras.service";
import { ApiClienteService } from "src/app/services/api-cliente.service";
import { ApiProductosService } from "src/app/services/api-productos.service";

@Component({
    templateUrl: 'deleteproductodialog.component.html',
    styleUrls: ['./deleteproductodialog.component.scss'],
    standalone: false
})

export class DeleteProductoDialogComponent implements OnInit {

    public productos!: any;
    public codigo!: string;
    isLoading!:boolean;

    constructor(
        public dialogRef : MatDialogRef<DeleteProductoDialogComponent>,
        public apiProductos: ApiProductosService,
        public snackBar: MatSnackBar,
        public apiManiobraProducto: ApiCatalogoManiobrasService
        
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
        this.apiProductos.getProducto().subscribe(response => {
            this.productos = response.data;
        })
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

                window.alert("Producto eliminado")
                this.isLoading = false;
                this.dialogRef.close();

            }
            else if (res.exito === 0) {
                window.alert("Ocurrió un error")
                this.isLoading = false;
                
            }
            else if (res.exito === 2) {
                window.alert("Este producto no se puede ELIMINAR porque tiene existencias.")
                this.isLoading = false;
                this.dialogRef.close();
            }
        })
        }

    

    }


}