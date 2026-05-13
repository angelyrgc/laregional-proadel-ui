import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Cliente } from "src/app/models/clientes";
import { ApiClienteService } from "src/app/services/api-cliente.service";
import { ApiTransportistasService } from "src/app/services/api-transportistas.service";

@Component({
    templateUrl: 'deletetransportistadialog.component.html',
    styleUrls: ['deletetransportistadialog.component.scss'],
    standalone: false
})

export class DeleteTransportistaDialogComponent implements OnInit {

    public transportistas!: any;
    public codigo!: string;
    isLoading!:boolean;
    
    constructor(
        public dialogRef : MatDialogRef<DeleteTransportistaDialogComponent>,
        public apiTransportista: ApiTransportistasService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {

        this.getTransportistas();
      }

    close() {
        this.dialogRef.close();
    }

    getTransportistas() {
        this.isLoading = true;
        setTimeout(() => {
            this.apiTransportista.getTransportistas().subscribe(response => {
                this.transportistas = response.data;
            })    
        this.isLoading = false;
        }, 500);

    }

    deleteTransportista() {
        this.isLoading = true;
        this.apiTransportista.deleteTransportista(this.codigo).subscribe(res => {
            if(res.exito === 1) {
                this.dialogRef.close();
                window.alert("Transportista eliminado")
                this.isLoading = false;
            }
            else if (res.exito === 0) {
                window.alert("Ocurrió un error")
                this.isLoading = false;
                
            }
            else if (res.exito === 2) {
                window.alert("Este transportista no se puede eliminar porque tiene un saldo existente.")
                this.isLoading = false;
            }
        })
    

    }
}