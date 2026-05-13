import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Transportistas } from "src/app/models/transportistas";
import { ApiTransportistasService } from "src/app/services/api-transportistas.service";

@Component({
    templateUrl: 'newtransportistadialog.component.html',
    styleUrls: ['newtransportistadialog.component.scss'],
    standalone: false
})

export class NewTransportistaDialogComponent {

    public codigo!: string;
    public nombre: string = '';
    public direccion: string = '';
    public telefono: string = '';
    isLoading!: boolean;
    

    constructor(
        public dialogRef : MatDialogRef<NewTransportistaDialogComponent>,
        public apiTransportista: ApiTransportistasService,
        public snackBar: MatSnackBar,
        
    ) {}

    close() {
        this.dialogRef.close();
    }

    addTransportista() {
        this.isLoading = true;
        const transportista: Transportistas = {
            nombre: this.nombre,
            codigo: this.codigo,
            direccion: this.direccion,
            telefono: this.telefono,
            saldoInicial: 0,
            registroTransporte: 0,
            pagosTransporte: 0, 
            estado: "ACTIVO"

        };

        this.apiTransportista.addTransportista(transportista).subscribe(response => {
            if(response.exito === 1) {
                this.dialogRef.close();
                window.alert("Transportista nuevo registrado")
                this.isLoading = false;
            }
            else if (response.exito === 0) {
                window.alert("Este transportista ya existe")
                this.isLoading = false;
                
            }
        })
    

    }
}