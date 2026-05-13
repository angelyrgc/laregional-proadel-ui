import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Gastos } from "src/app/models/gastos";
import { ApiGastosService } from "src/app/services/api-gastos.service";

@Component({
    templateUrl: 'newgastodialog.component.html',
    styleUrls: ['newgastodialog.component.scss'],
    standalone: false
})

export class NewGastoDialogComponent {

    public codigo!: string;
    public nombre: string = '';
    isLoading!:boolean;

    

    constructor(
        public dialogRef : MatDialogRef<NewGastoDialogComponent>,
        public apiGasto: ApiGastosService,
        public snackBar: MatSnackBar,
        
    ) {}

    close() {
        this.dialogRef.close();
    }

    addGasto() {
        this.isLoading = true;
        const gasto: Gastos = {
            codigo: this.codigo,
            descripcion: this.nombre,
            saldoGastos: 0,
            saldoManiobras: 0,
            saldoIncial: 0,
            estado: "ACTIVO"

        };

        this.apiGasto.addGasto(gasto).subscribe(response => {
            if(response.exito === 1) {
                this.dialogRef.close();
                window.alert("Gasto nuevo registrado")
                this.isLoading = false;
            }
            else if (response.exito === 0) {
                window.alert("Este gasto ya existe")
                this.isLoading = false;
                
            }
        })
    

    }
}