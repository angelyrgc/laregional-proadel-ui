import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Bancos } from "src/app/models/bancos";
import { ApiBancosService } from "src/app/services/api-bancos.service";


@Component({
    templateUrl: 'newbancodialog.component.html',
    styleUrls: ['newbancodialog.component.scss'],
    standalone: false
})

export class NewBancoDialogComponent {

    public codigo!: string;
    public nombre: string = '';
    public direccion!: string;
    public telefono!: string;
    public limite!: string;
    isLoading!:boolean;
    

    constructor(
        public dialogRef : MatDialogRef<NewBancoDialogComponent>,
        public apiBanco: ApiBancosService,
        public snackBar: MatSnackBar,
        
    ) {}

    close() {
        this.dialogRef.close();
    }

    addBanco() {
        this.isLoading = true;
        const banco: Bancos = {
            codigo: this.codigo,
            cuentaBancaria: this.nombre,
            depositosClienteNoRegistrado: 0,
            depositosCobranza: 0,
            depositosContado: 0,
            depositosPagoPrestamos: 0,
            depositosRentas: 0,
            retirosGastos: 0,
            retirosPagoProveedores: 0,
            retirosPagoTransporte: 0,
            retirosPrestamos: 0,
            saldoInicial: 0,
            estado: "ACTIVO",
            depositosPorAplicar: 0,
            retirosPorAplicar: 0
        };

        this.apiBanco.addBancos(banco).subscribe(response => {
            if(response.exito === 1) {
                this.dialogRef.close();
                window.alert("Banco nuevo registrado")
                this.isLoading = false;
            }
            else if (response.exito === 0) {
                window.alert("Este banco ya existe")
                this.isLoading = false;
                
            }
        })
    

    }
}