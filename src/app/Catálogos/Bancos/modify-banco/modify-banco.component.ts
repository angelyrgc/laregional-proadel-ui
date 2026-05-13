import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BancoEdit } from 'src/app/models/bancoedit';
import { ClientEdit } from 'src/app/models/clientedit';
import { ApiBancosService } from 'src/app/services/api-bancos.service';

@Component({
    selector: 'app-modify-banco',
    templateUrl: './modify-banco.component.html',
    styleUrls: ['./modify-banco.component.scss'],
    standalone: false
})
export class ModifyBancoComponent {

  public codigo!: string;
  public nombre: string = '';
  public direccion!: string;
  public telefono!: string;
  public limite!: string;
  isLoading!:boolean;
  public bancos!: any;
  public dataCliente!: any;
  

  constructor(
      public dialogRef : MatDialogRef<ModifyBancoComponent>,
      public apiBanco: ApiBancosService,
      public snackBar: MatSnackBar,
      
  ) {
    this.getBancos();
  }


  close() {
      this.dialogRef.close();
  }

  getBancos() {
    this.apiBanco.getBancos().subscribe(response => {
        this.bancos = response.data;
    })
}


addBanco() {

  this.isLoading = true;
  const cliente: BancoEdit = {
      CuentaBancaria: this.nombre,

    

  };

  this.apiBanco.editBanco(this.codigo, cliente).subscribe(response => {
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

getData() {

  this.isLoading = true;
  this.apiBanco.getBancos().subscribe((desc: any)=> {

        this.dataCliente = desc.data.filter((c: any) => c.codigo === this.codigo);
        this.nombre = this.dataCliente[0].cuentaBancaria


        this.isLoading = false;
        
      })    

}

}
