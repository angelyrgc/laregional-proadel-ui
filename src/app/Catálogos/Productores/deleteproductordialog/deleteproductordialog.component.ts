import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiClienteService } from 'src/app/services/api-cliente.service';
import { ApiContadoresService } from 'src/app/services/api-contadores.service';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiProductorService } from 'src/app/services/api-productor.service';

@Component({
    selector: 'app-deleteproductordialog',
    templateUrl: './deleteproductordialog.component.html',
    styleUrls: ['./deleteproductordialog.component.scss'],
    standalone: false
})
export class DeleteproductordialogComponent {

  public clientes!: any;
  public codigo!: string;
  isLoading!: boolean;

  constructor(
      public dialogRef : MatDialogRef<DeleteproductordialogComponent>,
      public apiCliente: ApiContadoresService,
      public snackBar: MatSnackBar,
      
      
  ) {}


  ngOnInit(): void {
      this.getClientes();
    }

  close() {
      this.dialogRef.close();
  }

  getClientes() {
    this.isLoading = true;
      this.apiCliente.getContador().subscribe((response: { data: any; }) => {
          this.clientes = response;
          this.isLoading = false;
      })

  }

  deleteCliente() {

    this.isLoading = true;

      this.apiCliente.deleteContador(this.codigo).subscribe(res => {
          if(res.exito === 1) {
              this.dialogRef.close();
              window.alert("Productor eliminado")
              this.isLoading = false;
          }
          else if (res.exito === 0) {
              window.alert("Ocurrió un error")
              this.isLoading = false;
              
          }
          else if (res.exito === 2) {
              window.alert("Este productor no se puede eliminar porque tiene un saldo existente.")
              this.isLoading = false;
          }
      })
  

  }
}
