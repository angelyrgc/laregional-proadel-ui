import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ApiGastosService } from "src/app/services/api-gastos.service";

@Component({
    templateUrl: 'deletegastodialog.component.html',
    styleUrls: ['deletegastodialog.component.scss'],
    standalone: false
})

export class DeleteGastoDialogComponent implements OnInit {

    public gastos!: any;
    public codigo!: string;
    isLoading!:boolean;

    constructor(
        public dialogRef : MatDialogRef<DeleteGastoDialogComponent>,
        public apiGastos: ApiGastosService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {
        this.isLoading = true;
        setTimeout(() => {
            this.getGastos();
            this.isLoading = false;
        }, 500);
        
      }

    close() {
        this.dialogRef.close();
    }

    getGastos() {
        this.apiGastos.getGastos().subscribe(response => {
            this.gastos = response.data;
        })
    }

    deleteGasto() {

        this.apiGastos.deleteGasto(this.codigo).subscribe(res => {
            if(res.exito === 1) {
                this.dialogRef.close();
                window.alert("Gasto eliminado")
                this.isLoading = false;
            }
            else if (res.exito === 0) {
                window.alert("Ocurrió un error")
                this.isLoading = false;
                
            }
            else if (res.exito === 2) {
                window.alert("Este gasto no se puede ELIMINAR porque tiene un saldo existente.")
                this.isLoading = false;
            }
        })
    

    }
}