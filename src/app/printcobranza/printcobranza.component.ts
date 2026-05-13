import { Component, OnInit } from "@angular/core";
import { MontoLetraService } from "../services/monto-letra.service";

@Component ({
    selector: 'app-printcobranza',
    templateUrl: './printcobranza.component.html',
    styleUrls: ['./printcobranza.component.scss'],
    standalone: false
})


export class PrintCobranzaComponent implements OnInit {

    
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
        let cobranza = localStorage.getItem('cobranza');
        this.data = (JSON.parse(cobranza!));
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