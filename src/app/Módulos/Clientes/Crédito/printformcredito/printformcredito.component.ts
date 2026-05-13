import { Component, Input, OnInit } from '@angular/core';
import { PrintCreditoService } from 'src/app/services/print-credito.service';


@Component({
    selector: 'app-printformcredito',
    templateUrl: './printformcredito.component.html',
    styleUrls: ['./printformcredito.component.scss'],
    standalone: false
})
export class PrintformcreditoComponent implements OnInit {

  suma: any;
  generalData = ['','','',''];
  bultos!: number;
  row0: any;
  row1: any;
  row2: any;
  row3: any;
  row4: any;
  row5: any;

  price1: any;
  price2: any;
  price3: any;
  price4: any;
  price5: any;
  price6: any;
  
  importe1: any;
  importe2: any;
  importe3: any;
  importe4: any;
  importe5: any;
  importe6: any;

  montoLetra: any;
  isLoading!: boolean;
  
  constructor(
    private printCredito: PrintCreditoService
   
  ) { }

  ngOnInit(): void {


    this.generalData = this.printCredito.generalData;
    this.suma = this.printCredito.total;
    this.row0 = this.printCredito.row0;
    this.row1 = this.printCredito.row1;
    this.row2 = this.printCredito.row2;
    this.row3 = this.printCredito.row3;
    this.row4 = this.printCredito.row4;
    this.row5 = this.printCredito.row5;
    
    

    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    
    });


  if (this.row0[0] !="" )  {this.price1 = formatter.format(this.row0[4]); this.importe1 = formatter.format(this.row0[3])} else {this.price1=''; this.importe1=''}
  if (this.row1[0] !="" )  {this.price2 = formatter.format(this.row1[4]); this.importe2 = formatter.format(this.row1[3])} else {this.price2=''; this.importe2=''}
  if (this.row2[0] !="" )  {this.price3 = formatter.format(this.row2[4]); this.importe3 = formatter.format(this.row2[3])} else {this.price3=''; this.importe3=''}
  if (this.row3[0] !="" )  {this.price4 = formatter.format(this.row3[4]); this.importe4 = formatter.format(this.row3[3])} else {this.price4=''; this.importe4=''}
  if (this.row4[0] !="" )  {this.price5 = formatter.format(this.row4[4]); this.importe5 = formatter.format(this.row4[3])} else {this.price5=''; this.importe5=''}
  if (this.row5[0] !="" )  {this.price6 = formatter.format(this.row5[4]); this.importe6 = formatter.format(this.row5[3])} else {this.price6=''; this.importe6=''}
  console.log(this.suma);
  this.getMontoLetra(Number(this.suma));

  this.suma = formatter.format(this.suma);

  setTimeout(print,1000);

  }

  getMontoLetra(monto: number) {

    var millon, centenaMiles, decenaMiles, miles, centena, decena, unidades, decimos, centecimos;
    var n1 = '0', n2 = '0', n3 = '0', n4 = '0', n5 = '0', n6 = '0', n7 = '0', n8 = '0', n9 = '0'
    var d1, d2, d3, d4, d5, d6, d7, d8

    const montoEnLetra = [
      {id:'1',millon:'UN MILLÓN',centenaMiles:'CIENTO',decenaMiles:'DIEZ',miles:'UN',centena:'CIENTO',decena:'DIEZ',unidades:'UN',decimos:'DIEZ',centesimos:'UN'},
      {id:'2',millon:'DOS MILLONES',centenaMiles:'DOSCIENTOS',decenaMiles:'VEINTI',miles:'DOS',centena:'DOSCIENTOS',decena:'VEINTE',unidades:'DOS',decimos:'VEINTE',centesimos:'DOS'},
      {id:'3',millon:'TRES MILLONES',centenaMiles:'TRESCIENTOS',decenaMiles:'TREINTA',miles:'TRES',centena:'TRESCIENTOS',decena:'TREINTA',unidades:'TRES',decimos:'TREINTA',centesimos:'TRES'},
      {id:'4',millon:'CUATRO MILLONES',centenaMiles:'CUATROCIENTOS',decenaMiles:'CUARENTA',miles:'CUATRO',centena:'CUATROCIENTOS',decena:'CUARENTA',unidades:'CUATRO',decimos:'CUARENTA',centesimos:'CUATRO'},
      {id:'5',millon:'CINCO MILLONES',centenaMiles:'QUINIENTOS',decenaMiles:'CINCUENTA',miles:'CINCO',centena:'QUINIENTOS',decena:'CINCUENTA',unidades:'CINCO',decimos:'CINCUENTA',centesimos:'CINCO'},
      {id:'6',millon:'SEIS MILLONES',centenaMiles:'SEISCIENTOS',decenaMiles:'SESENTA',miles:'SEIS',centena:'SEISCIENTOS',decena:'SESENTA',unidades:'SEIS',decimos:'SESENTA',centesimos:'SEIS'},
      {id:'7',millon:'SIETE MILLONES',centenaMiles:'SETECIENTOS',decenaMiles:'SETENTA',miles:'SIETE',centena:'SETECIENTOS',decena:'SETENTA',unidades:'SIETE',decimos:'SETENTA',centesimos:'SIETE'},
      {id:'8',millon:'OCHO MILLONES',centenaMiles:'OCHOCIENTOS',decenaMiles:'OCHENTA',miles:'OCHO',centena:'OCHOCIENTOS',decena:'OCHENTA',unidades:'OCHO',decimos:'OCHENTA',centesimos:'OCHO'},
      {id:'9',millon:'NUEVE MILLONES',centenaMiles:'NOVECIENTOS',decenaMiles:'NOVENTA',miles:'NUEVE',centena:'NOVECIENTOS',decena:'NOVENTA',unidades:'NUEVE',decimos:'NOVENTA',centesimos:'NUEVE'},
      {id:'10',millon:'DIEZ MILLONES',centenaMiles:'',decenaMiles:'',miles:'',centena:'',decena:'',unidades:'',decimos:'',centesimos:''}

    ]

    const decenaNumero = [
      {id:'0', number:'DIEZ'},
      {id:'1', number:'ONCE'},
      {id:'2', number:'DOCE'},
      {id:'3', number:'TRECE'},
      {id:'4', number:'CATORCE'},
      {id:'5', number:'QUINCE'},
      {id:'6', number:'DIECISEIS'},
      {id:'7', number:'DIECISIETE'},
      {id:'8', number:'DIECIOCHO'},
      {id:'9', number:'DIECINUEVE'}
    ] 

    if (monto >= 1000000) {

       n1 = monto.toString().substring(0,1);
       n2 = monto.toString().substring(1,2);
       n3 = monto.toString().substring(2,3);
       n4 = monto.toString().substring(3,4);
       n5 = monto.toString().substring(4,5);
       n6 = monto.toString().substring(5,6);
       n7 = monto.toString().substring(6,7);

      if (monto.toString().substring(8,9) === '') {n8 = '0';} else {n8 = monto.toString().substring(8,9)}
      if (monto.toString().substring(9,10) === '') {n9 = '0';} else {n9 = monto.toString().substring(9,10)}

    }

    else if (monto < 1000000 && monto >= 100000 ) {

      n2 = monto.toString().substring(0,1);
      n3 = monto.toString().substring(1,2);
      n4 = monto.toString().substring(2,3);
      n5 = monto.toString().substring(3,4);
      n6 = monto.toString().substring(4,5);
      n7 = monto.toString().substring(5,6);

     if (monto.toString().substring(7,8) === '') {n8 = '0';} else {n8 = monto.toString().substring(7,8)}
     if (monto.toString().substring(8,9) === '') {n9 = '0';} else {n9 = monto.toString().substring(8,9)}

    }

    else if (monto < 100000 && monto > 10000 ) {

      n3 = monto.toString().substring(0,1);
      n4 = monto.toString().substring(1,2);
      n5 = monto.toString().substring(2,3);
      n6 = monto.toString().substring(3,4);
      n7 = monto.toString().substring(4,5);

     if (monto.toString().substring(6,7) === '') {n8 = '0';} else {n8 = monto.toString().substring(6,7)}
     if (monto.toString().substring(7,8) === '') {n9 = '0';} else {n9 = monto.toString().substring(7,8)}

    }

    else if (monto < 10000 && monto >= 1000) {

      n4 = monto.toString().substring(0,1);
      n5 = monto.toString().substring(1,2);
      n6 = monto.toString().substring(2,3);
      n7 = monto.toString().substring(3,4);

     if (monto.toString().substring(5,6) === '') {n8 = '0';} else {n8 = monto.toString().substring(5,6)}
     if (monto.toString().substring(6,7) === '') {n9 = '0';} else {n9 = monto.toString().substring(6,7)}

    }

    else if (monto < 1000 && monto >= 100) {

      n5 = monto.toString().substring(0,1);
      n6 = monto.toString().substring(1,2);
      n7 = monto.toString().substring(2,3);

     if (monto.toString().substring(4,5) === '') {n8 = '0';} else {n8 = monto.toString().substring(4,5)}
     if (monto.toString().substring(5,6) === '') {n9 = '0';} else {n9 = monto.toString().substring(5,6)}

    }
    else if (monto < 100 && monto >= 10) {
 
      n6 = monto.toString().substring(0,1);
      n7 = monto.toString().substring(1,2);

     if (monto.toString().substring(3,4) === '') {n8 = '0';} else {n8 = monto.toString().substring(3,4)}
     if (monto.toString().substring(4,5) === '') {n9 = '0';} else {n9 = monto.toString().substring(4,5)}

    }

    else if (monto < 10 && monto >= 1) {

      n7 = monto.toString().substring(0,1);

     if (monto.toString().substring(2,3) === '') {n8 = '0';} else {n8 = monto.toString().substring(2,3)}
     if (monto.toString().substring(3,4) === '') {n9 = '0';} else {n9 = monto.toString().substring(3,4)}

    }
    else if (monto < 1 && monto > 0.1) {

     if (monto.toString().substring(2,3) === '') {n8 = '0';} else {n8 = monto.toString().substring(2,3)}
     if (monto.toString().substring(3,4) === '') {n9 = '0';} else {n9 = monto.toString().substring(3,4)}

    }

    else if (monto < 0.1 && monto >= 0.01) {

      if (monto.toString().substring(3,4) === '') {n9 = '0';} else {n9 = monto.toString().substring(3,4)}
 

    }

        // Assign the name to the number depending on the position and value
     if (n1 === '0') {millon = '0'} else {millon = montoEnLetra[Number(n1) - 1].millon}
     if (n2 === '0') {centenaMiles = '0'} else if (n2 === '1' && n3 === '0') {centenaMiles = 'CIEN'} else {centenaMiles = montoEnLetra[Number(n2) - 1].centenaMiles}
     if (n3 ==='0') {decenaMiles = '0'} else if (n3==='1') {decenaMiles = decenaNumero[Number(n4)].number} else if (n3 === '2' && n4 != '0') {decenaMiles = 'VEINTI'} else {decenaMiles = montoEnLetra[Number(n3) - 1].decenaMiles}
     if (n4 === '0') {miles = '0'} else if (n3 === '1') {miles = '0'} else {miles = montoEnLetra[Number(n4) - 1].miles}
     if (n5 === '0') {centena = '0'} else if (n5 === '1'&& n6 === '0' && n7 === '0') {centena = 'CIEN'} else (centena = montoEnLetra[Number(n5) - 1].centena )
     if (n6 === '0') {decena = '0'} else if (n6==='1') {decena = decenaNumero[Number(n7)].number} else if (n6 === '2' && n7 != '0') {decena = 'VEINTI'} else {decena = montoEnLetra[Number(n6) - 1].decena}
     if (n7 === '0') {unidades = '0'} else if (n6 === '1') {unidades = 'UNO'} else {unidades = montoEnLetra[Number(n7) - 1].unidades}
     if (n8 ==='0') {decimos = '0'} else if (n8 ==='1') {decimos = decenaNumero[Number(n9)].number} else if (n8 === '2' && n9 != '0') {decimos = 'VEINTI'} else {decimos = montoEnLetra[Number(n8) - 1].decimos}
     if (n9 === '0') {centecimos = '0'} else if (n8 === '1') {centecimos = '0'} else {centecimos = montoEnLetra[Number(n9) - 1].centesimos}

      // Assign the data that will be concatenated to the final total in letter

    if (millon === '0') {d1 = ""} else {d1 = millon};
    if (centenaMiles === '0') {d2 = ""} else {d2 = centenaMiles + " "}

    if (decenaMiles === '0' && miles === 'UN') {d3 = ""} 
    else if (decenaMiles === '0' && miles === '0') {d3 = ""} 
    else if (decenaMiles === '0') {d3 = miles + " " + ""}
    else if (n3 === '1') {d3 = decenaMiles + " " + ""}
    else if (decenaMiles === 'VEINTI') {d3 = decenaMiles + miles + " " + ""}
    else if (miles ==='0') {d3 = decenaMiles + " " + ""}
    else {d3 = decenaMiles + " " +"Y "+ miles + " " + "" }
   

    if (miles === "UN" && decenaMiles === '0') {d4 = "MIL "} 
    else if (miles === '0' && decenaMiles === '0' && centenaMiles === '0') {d4 = ""} 
    else {d4= "MIL "}

    if (centena === '0') {d5 = ""} else {d5 = centena +  " "}

    if (decena === '0' && unidades === '0') {d6 = ""}
    else if (decena === '0') {d6 = unidades + " "}
    else if (n6 === '1') {d6 = decena + " "}
    else if (decena === 'VEINTI') {d6= decena + unidades + " "}
    else if (unidades === '0') {d6 = decena + " "}
    else {d6 = decena + " Y " + unidades + " "}


    
    if (d6 === 'UN ' && d5 === "" && d4 === "" && d3 === "" && d2 === "" && d1 === "") {d7 = "PESO "}
    else if (d6 === "" && d5 === "" && d4 === "" && d3 === "" && d2 === "" && d1 != "") {d7 = "DE PESOS "}
    else if (d6 === "" && d5 === "" && d4 === "" && d3 === "" && d2 === "" && d1 === "") {d7 = ""}
    else {d7 = "PESOS "}

    if ( Number(n8) + Number(n9) === 0) {d8 = "CON CERO CENTAVOS"}
    else if (n8 === '0' && n9 === '1') {d8 = "CON " + centecimos + " CENTAVO "}
    else if (n8 === '1') {d8 = "CON " + decimos + " CENTAVOS"}
    else if (decimos === 'VEINTI') {d8 = "CON " + decimos + centecimos + " CENTAVOS "}
    else if (centecimos === '0') {d8 = "CON " + decimos + " CENTAVOS "}
    else if (decimos === '0') {d8 = "CON " + centecimos + " CENTAVOS "}
    else {d8 = "CON " + decimos + " Y " + centecimos + " CENTAVOS "}

    this.montoLetra = (d1 + d2 + d3 + d4 + d5 + d6 + d7 + d8);


  }



  

  

}
