import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Lote } from '../models/lote';
import { ApiGeneralDataService } from '../services/api-general-data.service';
import { TemporadaInicial } from '../models/temporadainicial';

@Component({
    selector: 'app-corte-fecha-inicial-dialog',
    templateUrl: './corte-fecha-inicial-dialog.component.html',
    styleUrls: ['./corte-fecha-inicial-dialog.component.scss'],
    standalone: false
})
export class CorteFechaInicialDialogComponent implements OnInit {

isLoading!: boolean;
picker!: any;
temporada!: any;
fecha!: any;
id!: number;

fechaAnterior!: any;

temp!: string;

constructor(
  public dialogRef : MatDialogRef<CorteFechaInicialDialogComponent>,
  @Inject(MAT_DIALOG_DATA) public mensaje: string,
  private apiTemporada: ApiGeneralDataService


  
) {}

ngOnInit(): void {
  console.log(this.mensaje);
  const [dia, mes, anio] = this.mensaje.split('/');
  this.fechaAnterior = new Date(Number(anio), Number(mes) - 1, Number(dia) + 1);
  console.log(this.fechaAnterior);
}




updateTemporada(temporada: any) {

  if (this.fecha) {

    const fecha = new Date(this.fecha);

    const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const mes = meses[fecha.getMonth()];
    const año = fecha.getFullYear();
    


    
    const temporadaInicial = `${mes} ${año}`;
    const fechaInicial = `${fecha.getDate()}/${fecha.getMonth() + 1}/${fecha.getFullYear()}`
  
    const temporada: TemporadaInicial = {
      fechaInicial: fechaInicial,
      temporadaInicial: temporadaInicial
    }


  
    this.apiTemporada.newTemporada(temporada).subscribe(response => {
     this.confirmar(temporadaInicial);
    })
  

  }

  else {
    window.alert("Ingresa una fecha de inicio");
  }

  

}

confirmar(temporada: string) {

 var temp = [{confirmado: true, temporada: temporada  }]
  
  this.dialogRef.close(temp)
}

close() {

  var temp = [{confirmado: false, temporada: null  }]

  this.dialogRef.close(temp);
}

}
