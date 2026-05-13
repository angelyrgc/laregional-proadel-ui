import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ClientEdit, ClientEditLimit } from 'src/app/models/clientedit';
import { Cliente } from 'src/app/models/clientes';
import { ApiClienteService } from 'src/app/services/api-cliente.service';

@Component({
    selector: 'app-modify-cliente-dialog',
    templateUrl: './modify-cliente-dialog.component.html',
    styleUrls: ['./modify-cliente-dialog.component.scss'],
    standalone: false
})
export class ModifyClienteDialogComponent {

  
  public codigo!: string;
  public nombre!: string;
  public direccion!: string;
  public telefono!: string;
  public limite!: number;
  isLoading!:boolean;
  public clientes!: any;
  public dataCliente!: any;
  public price!: string;

  constructor(
      public dialogRef : MatDialogRef<ModifyClienteDialogComponent>,
      public apiCliente: ApiClienteService,
      public snackBar: MatSnackBar,
      
  ) {

    this.getClientes();
  }

  getClientes() {
    this.apiCliente.getClientes().subscribe(response => {
        this.clientes = response.data;
        
    })
}

getData() {
    this.isLoading = true;
    this.apiCliente.getClientes().subscribe((desc: any)=> {

      
          this.dataCliente = desc.data.filter((c: any) => c.codigo === this.codigo);
          console.log(this.dataCliente);
          this.nombre = this.dataCliente[0].nombre
          this.direccion = this.dataCliente[0].direccion
          this.telefono = this.dataCliente[0].telefono
          this.price = this.dataCliente[0].limiteDeCredito

          this.isLoading = false;
          
        })    
}

 
  close() {
      this.dialogRef.close();
  }

  addCliente() {
      this.isLoading = true;
      const cliente: ClientEditLimit = {
          Nombre: this.nombre,
          Direccion: this.direccion,
          Telefono: this.telefono,
          LimiteDeCredito: this.limite
        

      };

      this.apiCliente.editClient(this.codigo, cliente).subscribe(response => {
          if(response.exito === 1) {
              this.dialogRef.close();
              window.alert("Cliente modificado")
              this.isLoading = false;
          }
          else if (response.exito === 0) {
              window.alert("Ocurrió un error, intentalo más tarde")
              this.isLoading = false;
              
          }
      })
  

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
}
