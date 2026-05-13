import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ApiBancosService } from "src/app/services/api-bancos.service";
import { ApiClienteService } from "src/app/services/api-cliente.service";

@Component({
    templateUrl: 'deletebancodialog.component.html',
    styleUrls: ['deletebancodialog.component.scss'],
    standalone: false
})

export class DeleteBancoDialogComponent implements OnInit {

    public bancos!: any;
    public codigo!: string;
   isLoading!:boolean;

    constructor(
        public dialogRef : MatDialogRef<DeleteBancoDialogComponent>,
        public apiBanco: ApiBancosService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {
        this.isLoading = true;
        setTimeout(() => {
            this.getBancos();
            this.isLoading = false;
        }, 500);
        
      }

    close() {
        this.dialogRef.close();
    }

    getBancos() {
        this.apiBanco.getBancos().subscribe(response => {
            this.bancos = response.data;
        })
    }

    deleteBanco() {

        this.apiBanco.deleteBancos(this.codigo).subscribe(res => {
            if(res.exito === 1) {
                this.dialogRef.close();
                window.alert("Banco eliminado")
                this.isLoading = false;
            }
            else if (res.exito === 0) {
                window.alert("Ocurrió un error")
                this.isLoading = false;
                
            }
            else if (res.exito === 2) {
                window.alert("Este banco no se puede ELIMINAR porque tiene un saldo existente.")
                this.isLoading = false;
            }
        })
    

    }
}