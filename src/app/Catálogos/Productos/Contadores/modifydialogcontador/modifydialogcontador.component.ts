import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Contador } from 'src/app/models/contador';
import { Correo } from 'src/app/models/mail';
import { Telefono } from 'src/app/models/telefono';
import { ApiContadoresService } from 'src/app/services/api-contadores.service';

@Component({
    selector: 'app-modifydialogcontador',
    templateUrl: './modifydialogcontador.component.html',
    styleUrls: ['./modifydialogcontador.component.scss'],
    standalone: false
})
export class ModifydialogcontadorComponent {

  constructor(
    public dialogRef: DialogRef<ModifydialogcontadorComponent>,
    @Inject (MAT_DIALOG_DATA) public data: any,
    private apiCliente: ApiContadoresService
  ) {}

  public clientes!: any;
  public codigo!: number;
  public limite!: string;
  public lote!: string;
  isLoading: boolean = false;
  public catalogoP!: any;
  public info!: any;

 



 ngOnInit(): void {


  this.getClientes();

  
}

close() {
  this.dialogRef.close();
}

getClientes() {

  this.apiCliente.getContador().subscribe((response : any) => {
      this.clientes = response.data;
      console.log(this.clientes)
  })

}


modifyLimite() {

this.isLoading = true;
console.log(this.codigo, this.info, this.data)
  if (this.codigo === null || this.codigo === undefined) {
      window.alert("Ingresa un contador válido")
      this.isLoading = false;
  }

  else if ((this.info) === ' '  || this.info === undefined) {
      window.alert("Ingresa la info para continuar")
      this.isLoading = false;

  } 

  else if (this.data === "CORREO") {

    const correo : Correo = {
      correo : this.info
    }


  this.apiCliente.modifyCorreo(this.codigo,correo).subscribe(res => {
      if(res.exito === 1) {
          this.dialogRef.close();
          window.alert("Correo modificado")
          this.isLoading = false;
      }

    })}

    
  else if (this.data === "TELÉFONO") {


    const telefono : Telefono = {
      telefono : this.info
    }


    this.apiCliente.modifyTelefono(this.codigo,telefono).subscribe(res => {
      if(res.exito === 1) {
          this.dialogRef.close();
          window.alert("Teléfono modificado")
          this.isLoading = false;
      }
  
      else if (res.exito === 0) {
          window.alert("Este contador no existe")
          this.isLoading = false;
          
  
      }
    })}


  }}