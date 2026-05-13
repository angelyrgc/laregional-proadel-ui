import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Cliente } from "src/app/models/clientes";
import { ApiClienteService } from "src/app/services/api-cliente.service";

@Component({
    templateUrl: 'deleteclientdialog.component.html',
    styleUrls: ['./deleteclientdialog.component.scss'],
    standalone: false
})

export class DeleteClientDialogComponent implements OnInit {

    public clientes!: any;
    public codigo!: string;
    isLoading!:boolean;

    constructor(
        public dialogRef : MatDialogRef<DeleteClientDialogComponent>,
        public apiCliente: ApiClienteService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {
        this.isLoading = true;
        setTimeout(() => {
            this.getClientes();
            this.isLoading = false;
        }, 500);
        
      }

    close() {
        this.dialogRef.close();
    }

    getClientes() {
        this.apiCliente.getClientes().subscribe(response => {
            this.clientes = response.data;
            
        })
    }

    deleteCliente() {

        this.isLoading = true;
        this.apiCliente.deleteClient(this.codigo).subscribe(res => {
            if(res.exito === 1) {
                this.dialogRef.close();
                window.alert("Cliente eliminado")
                this.isLoading = false;
            }
            else if (res.exito === 0) {
                window.alert("Ocurrió un error")
                this.isLoading = false;
                
            }
            else if (res.exito === 2) {
                window.alert("Este cliente no se puede eliminar porque tiene un saldo existente.")
                this.isLoading = false;
            }
        })
    

    }
}