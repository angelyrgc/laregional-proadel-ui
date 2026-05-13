import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeleteproductordialogComponent } from 'src/app/Catálogos/Productores/deleteproductordialog/deleteproductordialog.component';
import { ApiProductorService } from 'src/app/services/api-productor.service';

@Component({
    selector: 'app-deletedialogcontador',
    templateUrl: './deletedialogcontador.component.html',
    styleUrls: ['./deletedialogcontador.component.scss'],
    standalone: false
})
export class DeletedialogcontadorComponent {

  public clientes!: any;
  public codigo!: string;
  isLoading!: boolean;

  constructor(
      public dialogRef : MatDialogRef<DeletedialogcontadorComponent>,
      public apiCliente: ApiProductorService,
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
      this.apiCliente.getListaProductores().subscribe((response: { data: any; }) => {
          this.clientes = response;
          this.isLoading = false;
      })

  }

  deleteCliente() {

    this.isLoading = true;

      this.apiCliente.deleteProductor(this.codigo).subscribe(res => {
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
