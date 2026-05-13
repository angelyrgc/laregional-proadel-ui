import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Cliente } from "src/app/models/clientes";
import { ApiClienteService } from "src/app/services/api-cliente.service";
import { ApiPrestatariosService } from "src/app/services/api-prestatarios.service";

@Component({
    templateUrl: 'deleteprestatariodialog.component.html',
    styleUrls: ['deleteprestatariodialog.component.scss'],
    standalone: false
})

export class DeletePrestatarioDialogComponent implements OnInit {

    public prestatarios!: any;
    public codigo!: string;
    isLoading!:boolean;

    constructor(
        public dialogRef : MatDialogRef<DeletePrestatarioDialogComponent>,
        public apiPrestatarios: ApiPrestatariosService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {
        this.isLoading = true;
        setTimeout(() => {
            this.getPrestatarios();
            this.isLoading = false;
        }, 500);
        
      }

    close() {
        this.dialogRef.close();
    }

    getPrestatarios() {
        this.apiPrestatarios.getPrestatarios().subscribe(response => {
            this.prestatarios = response.data;
        })
    }

    deletePrestatarios() {
        this.isLoading = true;
        this.apiPrestatarios.deletePrestatario(this.codigo).subscribe(res => {
            if(res.exito === 1) {
                this.dialogRef.close();
                window.alert("Prestatario eliminado")
                this.isLoading = false;
            }
            else if (res.exito === 0) {
                window.alert("Ocurrió un error")
                this.isLoading = false;
                
            }
            else if (res.exito === 2) {
                window.alert("Este prestatario no se puede ELIMINAR porque tiene un saldo existente.")
                this.isLoading = false;
            }
        })
    

    }
}