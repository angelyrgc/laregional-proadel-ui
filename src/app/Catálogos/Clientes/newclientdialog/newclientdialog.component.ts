import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Cliente } from "src/app/models/clientes";
import { ApiClienteService } from "src/app/services/api-cliente.service";

@Component({
    templateUrl: 'newclientdialog.component.html',
    styleUrls: ['./newclientdialog.component.scss'],
    standalone: false
})

export class NewClientDialogComponent {

    public codigo!: string;
    public nombre!: string;
    public direccion!: string;
    public telefono!: string;
    public limite!: number;
    public price!: string;
    isLoading!:boolean;
    clientForm!: any;
    

    constructor(
        public dialogRef : MatDialogRef<NewClientDialogComponent>,
        public apiCliente: ApiClienteService,
        public snackBar: MatSnackBar,
        
    ) {}

    
    close() {
        this.dialogRef.close();
    }


    formatAmount(event: Event) {
    
        const input = event.target as HTMLInputElement;
        if (input) {
          let value = input.value.replace(/\D/g, '');
          value = (Number(value) / 100).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
    
          input.value = value;
          this.price = input.value;
          
          const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ""));
            this.limite = numericValue;
         
        }
    
    
      }

    addCliente() {
        this.isLoading = true;
        if (this.limite === null || this.limite === undefined) {
            this.limite = 0;
        }
        const cliente: Cliente = {
            nombre: this.nombre,
            codigo: this.codigo,
            direccion: this.direccion,
            telefono: this.telefono,
            limiteDeCredito: this.limite,
            saldoInicial: 0,
            totalCobranza: 0,
            totalCredito: 0,
            estado: "ACTIVO"

        };

        this.apiCliente.addClient(cliente).subscribe(response => {
            if(response.exito === 1) {
                this.dialogRef.close();
                window.alert("Cliente nuevo registrado")
                this.isLoading = false;
            }
            else if (response.exito === 0) {
                window.alert("Este cliente ya existe")
                this.isLoading = false;
                
            }
        })
    

    }
}