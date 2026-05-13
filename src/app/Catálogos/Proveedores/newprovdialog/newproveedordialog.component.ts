import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Proveedor } from "src/app/models/proveedor";
import { ApiProveedoresService } from "src/app/services/api-proveedores.service";

@Component({
    templateUrl: 'newproveedordialog.component.html',
    styleUrls: ['newproveedordialog.component.scss'],
    standalone: false
})

export class NewProveedorDialogComponent {

    public codigo!: string;
    public nombre!: string;
    public direccion!: string;
    public telefono!: string;
    public ciudad!: string;

    isLoading!:boolean;

    constructor(
        public dialogRef : MatDialogRef<NewProveedorDialogComponent>,
        public apiProveedor: ApiProveedoresService,
        public snackBar: MatSnackBar,
        
    ) {}

    close() {
        this.dialogRef.close();
    }

    addProveedor() {
        this.isLoading = true;
        const proveedor: Proveedor = {
            nombre: this.nombre,
            codigo: this.codigo,
            direccion: this.direccion,
            telefono: this.telefono,
            ciudad: this.ciudad,
            saldoInicial: 0,
            abonoDevCompra: 0,
            abonoPagoProv: 0,
            importeCompras: 0,
            estado: "ACTIVO"

        };

        this.apiProveedor.addProveedor(proveedor).subscribe(response => {
            if(response.exito === 1) {
                this.dialogRef.close();
                window.alert("Proveedor nuevo registrado")
                this.isLoading = false;
            }
            else if (response.exito === 0) {
                window.alert("Este proveedor ya existe")
                this.isLoading = false;
            }
        })
    

    }
}