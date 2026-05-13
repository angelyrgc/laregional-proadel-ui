import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ClientEdit } from 'src/app/models/clientedit';
import { ApiTransportistasService } from 'src/app/services/api-transportistas.service';

@Component({
    selector: 'app-modify-transporte',
    templateUrl: './modify-transporte.component.html',
    styleUrls: ['./modify-transporte.component.scss'],
    standalone: false
})
export class ModifyTransporteComponent {

  public codigo!: string;
  public nombre!: string;
  public direccion!: string;
  public telefono!: string;
  public limite!: string;
  isLoading!:boolean;
  public clientes!: any;
  public dataCliente!: any;

  constructor(
      public dialogRef : MatDialogRef<ModifyTransporteComponent>,
      public apiCliente: ApiTransportistasService,
      public snackBar: MatSnackBar,
      
  ) {

    this.getClientes();
  }

  getClientes() {
    this.apiCliente.getTransportistas().subscribe(response => {
        this.clientes = response.data;
        
    })
}

getData() {
    this.isLoading = true;
    this.apiCliente.getTransportistas().subscribe((desc: any)=> {

          this.dataCliente = desc.data.filter((c: any) => c.codigo === this.codigo);
          this.nombre = this.dataCliente[0].nombre
          this.direccion = this.dataCliente[0].direccion
          this.telefono = this.dataCliente[0].telefono

          this.isLoading = false;
          
        })    
}

 
  close() {
      this.dialogRef.close();
  }

  addCliente() {
      this.isLoading = true;
      const cliente: ClientEdit = {
          Nombre: this.nombre,
          Direccion: this.direccion,
          Telefono: this.telefono,
          

      };

      this.apiCliente.editClient(this.codigo, cliente).subscribe(response => {
          if(response.exito === 1) {
              this.dialogRef.close();
              window.alert("Transportista modificado")
              this.isLoading = false;
          }
          else if (response.exito === 0) {
              window.alert("Ocurrió un error, intentalo más tarde")
              this.isLoading = false;
              
          }
      })
  

  }

}
