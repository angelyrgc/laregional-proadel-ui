import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ApiClienteService } from "src/app/services/api-cliente.service";
import { ApiProcesosService } from "src/app/services/api-procesos.service";

@Component({
    templateUrl: 'deleteprocesodialog.component.html',
    standalone: false
})

export class DeleteProcesoDialogComponent implements OnInit {

    responsable = localStorage.getItem('usuario')!;
   folio!: number;
   isLoading!: boolean;
    
    constructor(
        public dialogRef : MatDialogRef<DeleteProcesoDialogComponent>,
        private apiProceso: ApiProcesosService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {

      }

    close() {
        this.dialogRef.close();
    }


    deleteProceso() {

        this.apiProceso.modifyProcesos(this.folio, this.responsable).subscribe(res => {
            if(res.exito === 1) {
                this.dialogRef.close();
                window.alert("Proceso eliminado")
            }
            else if (res.exito === 0) {
                window.alert("Ocurrió un error")
                
            }
        })
    

    }
}