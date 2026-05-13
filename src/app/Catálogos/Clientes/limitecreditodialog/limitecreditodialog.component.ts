import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Cliente } from "src/app/models/clientes";
import { LimiteCredito } from "src/app/models/limitecredito";
import { ApiClienteService } from "src/app/services/api-cliente.service";

@Component({
    templateUrl: 'limitecreditodialog.component.html',
    standalone: false
})

export class LimiteCreditoDialog implements OnInit {

    public clientes!: any;
    public codigo!: string;
    public limite!: string;
   

    constructor(
        public dialogRef : MatDialogRef<LimiteCreditoDialog>,
        public apiCliente: ApiClienteService,
        public snackBar: MatSnackBar,
        
    ) {}


    ngOnInit(): void {
        this.getClientes();
      }

    close() {
        this.dialogRef.close();
    }

    getClientes() {
        this.apiCliente.getClientes().subscribe(response => {
            this.clientes = response.data;
        })
    }


    modifyLimite() {

        if (this.codigo === '' || this.codigo === undefined) {
            window.alert("Ingresa un cliente válido")
        }

        else if (Number(this.limite) < 0 || this.limite === '' || this.limite === undefined) {
            window.alert("Este límite de crédito no es válido")

        } 

        else {

        const limite: LimiteCredito = {
            limiteDeCredito: this.limite
        }

        this.apiCliente.modifyClient(this.codigo, limite).subscribe(res => {
            if(res.exito === 1) {
                this.dialogRef.close();
                window.alert("Límite de crédito modificado")
            }
            else if (res.exito === 0) {
                window.alert("Este cliente no existe")
                
            }
        })
    }

    }
}