import { Component, OnInit } from '@angular/core';
import { MontoLetraService } from '../services/monto-letra.service';

@Component({
    selector: 'app-printprestamo',
    templateUrl: './printprestamo.component.html',
    styleUrls: ['./printprestamo.component.scss'],
    standalone: false
})
export class PrintprestamoComponent implements OnInit {

  public data: any;
  public folio!: number;
  public fecha!: string;
  public cliente!: string;
  public concepto!: string;
  public formaPago!: string;
  public banco!: string;
  public monto!: number;
  public saldo!: number;
  public montoLetra!: any;

  constructor(

      public apiMonto: MontoLetraService
  ) {

      let prestamo = localStorage.getItem('prestamo');
      this.data = (JSON.parse(prestamo!));
  }

  price = 0;
  ngOnInit(): void {
      this.arrangeData();
      setTimeout(() => {
      window.print();
      }, 1000);
      
  }

  arrangeData() {

     

          this.folio = this.data.Folio;
          this.fecha = this.data.Fecha;
          this.cliente = this.data.recibi;
          this.monto = this.data.abono;
          this.montoLetra = this.apiMonto.getMontoLetra(this.monto);
          this.concepto = this.data.concepto;
          this.formaPago = this.data.formaPago;
          this.banco = this.data.recibio;
          this.saldo = this.data.saldoActual;
  

      

  }


}
