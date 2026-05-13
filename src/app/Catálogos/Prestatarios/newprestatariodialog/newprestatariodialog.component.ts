import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Cliente } from "src/app/models/clientes";
import { Prestatarios } from "src/app/models/prestatarios";
import { ApiClienteService } from "src/app/services/api-cliente.service";
import { ApiPrestatariosService } from "src/app/services/api-prestatarios.service";

@Component({
    templateUrl: 'newprestatariodialog.component.html',
    styleUrls: ['newprestatariodialog.component.scss'],
    standalone: false
})

export class NewPrestatarioDialogComponent {

    public codigo!: string;
    public nombre: string = '';
    public direccion: string = '';
    public telefono: string= '';
    isLoading!:boolean;

    

    constructor(
        public dialogRef : MatDialogRef<NewPrestatarioDialogComponent>,
        public apiPrestatario: ApiPrestatariosService,
        public snackBar: MatSnackBar,
        
    ) {}

    close() {
        this.dialogRef.close();
    }

    addPrestatario() {

        this.isLoading = true;
        const prestatario: Prestatarios = {
            nombre: this.nombre,
            codigo: this.codigo,
            direccion: this.direccion,
            telefono: this.telefono,
            prestamos: 0,
            pagoPrestamos: 0,
            saldoInicial: 0,
            estado: "ACTIVO"

        };

        this.apiPrestatario.addPrestatario(prestatario).subscribe(response => {
            if(response.exito === 1) {
                this.dialogRef.close();
                window.alert("Prestatario nuevo registrado")
                this.isLoading = false;
            }
            else if (response.exito === 0) {
                window.alert("Este prestatario ya existe")
                this.isLoading = false;
                
            }
        })
    

    }
}