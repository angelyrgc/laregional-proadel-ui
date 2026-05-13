import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Proveedor } from 'src/app/models/proveedor';
import { ProveedorEdit } from 'src/app/models/proveedoredit';
import { ApiProveedoresService } from 'src/app/services/api-proveedores.service';

@Component({
    selector: 'app-modify-proveedor',
    templateUrl: './modify-proveedor.component.html',
    styleUrls: ['./modify-proveedor.component.scss'],
    standalone: false
})
export class ModifyProveedorComponent {

  public codigo!: string;
  public nombre!: string;
  public direccion!: string;
  public telefono!: string;
  public ciudad!: string;
  public proveedores!: any;
  isLoading!:boolean;
  public dataCliente!: any;


  constructor(
      public dialogRef : MatDialogRef<ModifyProveedorComponent>,
      public apiProveedor: ApiProveedoresService,
      public snackBar: MatSnackBar,
      public apiProveedores: ApiProveedoresService,

      
  ) { this.getProveedores();
  }

  close() {
      this.dialogRef.close();
  }

  getProveedores() {
    this.apiProveedores.getProveedores().subscribe(response => {
        this.proveedores = response.data;
    })
}

addProveedor() {
    this.isLoading = true;
    const cliente: ProveedorEdit = {
        Nombre: this.nombre,
        Direccion: this.direccion,
        Telefono: this.telefono,
        Ciudad: this.ciudad
      

    };

    this.apiProveedor.editProveedor(this.codigo, cliente).subscribe(response => {
        if(response.exito === 1) {
            this.dialogRef.close();
            window.alert("Proveedor modificado")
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
    this.apiProveedor.getProveedores().subscribe((desc: any)=> {

          this.dataCliente = desc.data.filter((c: any) => c.codigo === this.codigo);
          this.nombre = this.dataCliente[0].nombre
          this.direccion = this.dataCliente[0].direccion
          this.telefono = this.dataCliente[0].telefono
          this.ciudad = this.dataCliente[0].ciudad

          this.isLoading = false;
          
        })    
}








}
