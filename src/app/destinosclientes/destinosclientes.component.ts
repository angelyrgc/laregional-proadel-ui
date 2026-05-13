import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiClienteService } from '../services/api-cliente.service';
import { Choferes } from '../models/choferes';
import { Maniobras } from '../models/maniobras';

@Component({
    selector: 'app-destinosclientes',
    templateUrl: './destinosclientes.component.html',
    styleUrls: ['./destinosclientes.component.scss'],
    standalone: false
})
export class DestinosclientesComponent {

  public codigo!: string;
  public nombre!: string;
  public direccion!: string;
  public telefono!: string;
  public limite!: number;
  isLoading!:boolean;
  public clientes!: any;
  public dataCliente!: any;
  public price!: string;
  public bultos: number = 0;
  nombreChofer!: any;
  tipoManiobra!: any;



  choferes: Choferes[] = [
    {value: 'jorge', viewValue: 'JORGE'},
    {value: 'jair', viewValue: 'JAIR'},
    {value: 'franco', viewValue: 'FRANCO'},
    {value: 'miguelon', viewValue: 'MIGUELON'},
    {value: 'otros', viewValue: 'OTROS'}
  ];

  maniobras: Maniobras[] = [
    {nombre: 'CARGA'},
    {nombre: 'DESCARGA'},
    {nombre: 'CARGA Y DESCARGA'},
    {nombre: 'SIN MANIOBRAS'}

  ]
  

  constructor( @Inject(MAT_DIALOG_DATA) public data: any,
      public dialogRef : MatDialogRef<DestinosclientesComponent>,
      public apiCliente: ApiClienteService,
      public snackBar: MatSnackBar,
      
     
      
  ) {

    
    this.getClientes();
  }

  getClientes() {
    
    this.apiCliente.getDestino(this.data).subscribe(response => {
      console.log(response.data)
     if (response.data.length === 0 ) {
      this.clientes = [{
        codigo: '',
        destino: 'N/A'
      }]
     }
     else {
      this.clientes = response.data;
     }
    
       
    })
}

addDestino() {


    if (this.codigo === undefined) {
      window.alert("Ingresa un destino para continuar");
    }
   else if (this.nombreChofer === undefined) {
      window.alert("Ingresa un chofer para continuar");
    }
    else if (this.tipoManiobra === undefined) {
      window.alert("Selecciona el tipo de maniobra para continuar");
    }
    else {
     let destino = this.codigo
     let maniobra = this.tipoManiobra
     let chofer = this.nombreChofer
     let bultos = this.bultos
     this.data = [
      maniobra, chofer, destino, bultos
    ]
     this.dialogRef.close(this.data)
     
    }
   
  }




close() {

  
  
}



}
