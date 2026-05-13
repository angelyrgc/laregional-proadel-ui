import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ApiGeneralDataService } from '../services/api-general-data.service';
import { Lote } from '../models/lote';
import { CorteTemporada } from '../models/cortetemporada';

@Component({
    selector: 'app-corte-fecha-final-dialog',
    templateUrl: './corte-fecha-final-dialog.component.html',
    styleUrls: ['./corte-fecha-final-dialog.component.scss'],
    standalone: false
})
export class CorteFechaFinalDialogComponent implements OnInit {

isLoading!: boolean;
picker!: any;
temporada!: any;
fecha!: any;
id!: number;
fechaInicial!: any;

temp!: string;

constructor(
  public dialogRef : MatDialogRef<CorteFechaFinalDialogComponent>,
  @Inject(MAT_DIALOG_DATA) public mensaje: string,
  private apiTemporada: ApiGeneralDataService


  
) {}

ngOnInit(): void {
  this.getTemporada();
  
}

getTemporada() {
 
    this.apiTemporada.getLastTemporada().subscribe(response => {
      console.log(response.data.length)
      if (response.data.length === 0) {
        this.temporada = response.data.temporada;
        this.id = response.data.id;

        const fechaString = response.data.fechaInicial;
        const [dia, mes, anio] = fechaString.split('/');
        this.fechaInicial = new Date(Number(anio), Number(mes) - 1, Number(dia));
      }
      else {
        this.temporada = response.data[0].temporada;
        this.id = response.data[0].id;
        const fechaString = response.data[0].fechaInicial;
        const [dia, mes, anio] = fechaString.split('/');
        this.fechaInicial = new Date(Number(anio), Number(mes) - 1, Number(dia));
       
      }
  

      
    })
 
  
}


updateTemporada(temporada: any) {

  if (this.fecha) {

    const fecha = new Date(this.fecha);

    const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const mes = meses[fecha.getMonth()];
    const año = fecha.getFullYear();
    
    const temporadaFinal = `${mes} ${año}`;
    const fechaFinal = `${fecha.getDate()}/${fecha.getMonth() + 1}/${fecha.getFullYear()}`
  
    const temporada: CorteTemporada = {
      fechaFinal: fechaFinal,
      temporadaFinal: temporadaFinal
    }

   var temp = this.temporada + temporadaFinal
  
  
    this.apiTemporada.postTemporada(Number(this.id),temporada).subscribe(response => {
     this.confirmar(temp, fechaFinal);
    })
  

  }

  else {
    window.alert("Ingresa una fecha de corte");
  }

  

}

confirmar(temporada: string, fechaFinal: string) {

 var data = [{confirmado: true,  temp: temporada, fechaFinal: fechaFinal }]
  
  this.dialogRef.close(data)
}

close() {
  this.dialogRef.close(false);
}

}
