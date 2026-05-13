import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ApiProveedoresService } from "src/app/services/api-proveedores.service";

@Component({
    templateUrl: 'deleteproveedordialog.component.html',
    styleUrls: ['deleteproveedordialog.component.scss'],
    standalone: false
})

export class DeleteProveedorDialogComponent implements OnInit {

    public proveedores!: any;
    public codigo!: string;
    isLoading!:boolean;

    constructor(
        public dialogRef : MatDialogRef<DeleteProveedorDialogComponent>,
        public apiProveedores: ApiProveedoresService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {
        this.isLoading = true;
        setTimeout(() => {
            this.getProveedores();
            this.isLoading = false;
        }, 500);
        
      }

    close() {
        this.dialogRef.close();
    }

    getProveedores() {
        this.apiProveedores.getProveedores().subscribe(response => {
            this.proveedores = response.data;
        })
    }

    deleteProveedor() {
        this.isLoading = true;

        this.apiProveedores.deleteProveedor(this.codigo).subscribe(res => {
            if(res.exito === 1) {
                this.dialogRef.close();
                window.alert("Proveedor eliminado")
                this.isLoading = false;
            }
            else if (res.exito === 0) {
                window.alert("Ocurrió un error")
                this.isLoading = false;
                
            }
            else if (res.exito === 2) {
                window.alert("Este proveedor no se puede ELIMINAR porque tiene un saldo existente.")
                this.isLoading = false;
            }
        })
    

    }
}