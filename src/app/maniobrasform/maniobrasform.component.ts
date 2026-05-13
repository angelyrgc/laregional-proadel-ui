import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import {FormBuilder} from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Choferes } from '../models/choferes';
import { Maniobras } from '../models/maniobras';


@Component({
    selector: 'app-maniobrasform',
    templateUrl: './maniobrasform.component.html',
    styleUrls: ['./maniobrasform.component.scss'],
    standalone: false
})
export class ManiobrasformComponent {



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


  nombreChofer!: any;
  tipoManiobra!: any;
  data!: any[]


  constructor(
    public dialogRef: MatDialogRef<ManiobrasformComponent>,
    public _formBuilder: FormBuilder,
    public snackBar: MatSnackBar
  ) { }


  save() {
    if (this.nombreChofer === undefined) {
      window.alert("Ingresa un chofer para continuar");
    }
    else if (this.tipoManiobra === undefined) {
      window.alert("Selecciona el tipo de maniobra para continuar");
    }
    else {
     let maniobra = this.tipoManiobra
     let chofer = this.nombreChofer
     this.data = [
        maniobra, chofer
      ]
      

      this.dialogRef.close(this.data)
     
    }
   
  }

  



}
