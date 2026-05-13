import { DialogRef } from '@angular/cdk/dialog';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Contador } from 'src/app/models/contador';
import { ApiContadoresService } from 'src/app/services/api-contadores.service';

@Component({
    selector: 'app-newdialogcontador',
    templateUrl: './newdialogcontador.component.html',
    styleUrls: ['./newdialogcontador.component.scss'],
    standalone: false
})
export class NewdialogcontadorComponent implements OnInit {

 constructor(
  public dialogRef: DialogRef,
  private apiContador: ApiContadoresService
 ) {}
   
  public nombre!: string;
  public correo!: string;
  public telefono!: string;
  isLoading!: boolean;

ngOnInit(): void {

}

close() {
  this.dialogRef.close();
}

addCliente() {
  this.isLoading = true;
  
  const contador: Contador = {
    
    Nombre: this.nombre,
    
    Telefono: this.telefono,
    Correo: this.correo,
   
  };

  this.apiContador.addContador(contador).subscribe(response => {
      if(response.exito === 1) {
          this.dialogRef.close();
          window.alert("Contador registrado");
          this.isLoading = false;
      }
      else if (response.exito === 0) {
          window.alert("Este contador ya existe")
          this.isLoading = false;
          
      }
  })


}




}
