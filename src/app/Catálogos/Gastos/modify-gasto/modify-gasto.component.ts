import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ClientEdit } from 'src/app/models/clientedit';
import { GastoEdit } from 'src/app/models/gastoedit';
import { ApiGastosService } from 'src/app/services/api-gastos.service';

@Component({
    selector: 'app-modify-gasto',
    templateUrl: './modify-gasto.component.html',
    styleUrls: ['./modify-gasto.component.scss'],
    standalone: false
})
export class ModifyGastoComponent {

  public codigo!: string;
  public nombre: string = '';
  isLoading!:boolean;
  public dataCliente!: any;
  public gastos!: any;
  

  constructor(
      public dialogRef : MatDialogRef<ModifyGastoComponent>,
      public apiGasto: ApiGastosService,
      public snackBar: MatSnackBar,
      
  ) {
    this.getGastos();
  }

  close() {
      this.dialogRef.close();
  }


  getGastos() {
    this.apiGasto.getGastos().subscribe(response => {
        this.gastos = response.data;
    })
}


  addGasto() {
    this.isLoading = true;
    const cliente: GastoEdit = {
        Descripcion: this.nombre,

      

    };

    this.apiGasto.editGasto(this.codigo, cliente).subscribe(response => {
        if(response.exito === 1) {
            this.dialogRef.close();
            window.alert("Gasto modificado")
            this.isLoading = false;
        }
        else if (response.exito === 0) {
            window.alert("Ocurrió un error, intentalo más tarde")
            this.isLoading = false;
            
        }
    })

  }


  getData() {
    this.isLoading = true;
    this.apiGasto.getGastos().subscribe((desc: any)=> {

          this.dataCliente = desc.data.filter((c: any) => c.codigo === this.codigo);
          this.nombre = this.dataCliente[0].descripcion

          this.isLoading = false;
          
        })    
}






}
