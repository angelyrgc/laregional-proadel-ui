import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Filter } from 'src/app/models/filter';
import * as XLSX from 'xlsx';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiReportesClientesService } from 'src/app/services/api-reportes-clientes.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-reportegastos',
    templateUrl: './reportegastos.component.html',
    styleUrls: ['./reportegastos.component.scss'],
    standalone: false
})
export class ReportegastosComponent implements OnInit {

  public dataReporte!: any;
  public saldoActual!: number;
  public saldosTotales: any;
  public cliente!: string;
  public saldoInicial!: number;
  public fechaInicial!: any;
  public fechaFinal!: any;
  public clienteReporte!:any;
  public codigos!: any;
  public codigo!: any;
  public initialDate!: any;
  public finalDate!:any;
  public userData!: any;
  public dataReporteAnterior!: any;
  isLoading!: boolean;
    
  constructor(
    private apiReporte: ApiReportesClientesService,
    private apiGeneralService: ApiGeneralDataService,
    private snackBar: MatSnackBar,
    private apiExcel: ExportexcelService
  ) { }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getCodigos();
      this.isLoading = false;
    }, 500);
  }

  getCodigos() {
    this.apiGeneralService.getCatalogos('/catalogogastos').subscribe(res => {
      this.codigos = res.data;
      return this.codigos;
      
    })
  }

  getSaldos() {
    this.apiGeneralService.getCatalogos('/catalogogastos').subscribe(res => {
      this.userData = res.data.filter((codigo: any) => codigo.codigo === this.codigo);
    })
  }

  filters() {
  

    const filters: Filter = {
      Usuario: this.codigo,
      FechaInicial: this.fechaInicial,
      FechaFinal: this.fechaFinal
    }
   
    this.cliente = filters.Usuario;
    this.fechaInicial = filters.FechaInicial;
    this.fechaFinal = filters.FechaFinal;
    if (filters.Usuario === undefined || filters.Usuario === '') {
      window.alert("Ingresa un usuario");
      
    }
    else if (filters.FechaInicial === undefined || filters.FechaInicial === null || filters.FechaInicial === '') {
      window.alert("Ingresa una fecha inicial");
    
    }
    else if (filters.FechaFinal === undefined || filters.FechaFinal === null || filters.FechaFinal === '') {
      window.alert("Ingresa una fecha final");
  
    }
    else {
      this.generateReporte(filters);
     
    }
  }
  

  generateReporte(filters: Filter) {

    this.isLoading = true;
    setTimeout(() => {
      this.apiReporte.getData(filters, '/reportgastos').subscribe(res=> {
        this.dataReporte = res.dataActual;
        this.dataReporteAnterior = res.dataAnterior;
        this.valoresAcumulados(this.dataReporte, this.dataReporteAnterior);
      })
      this.isLoading = false;
    }, 500);
  
  }


  valoresAcumulados(dataReporte: any, dataReporteAnterior: any) {

    let saldo = 0;
    let totalesAcum: number[] = []
    let sum = this.userData[0].saldoInicial;
    for (let i = 0; i < dataReporteAnterior.length; i++) {
      sum += dataReporteAnterior[i].saldo;
     
    }

    this.saldoInicial = sum;

    for (let i = 0; i < dataReporte.length; i++) {
      sum += dataReporte[i].saldo;
      saldo += dataReporte[i].saldo;
      dataReporte[i]["saldoFinal"] = sum;
      totalesAcum.push(sum)
    } 

    this.saldoActual = saldo + this.saldoInicial;
    this.clienteReporte = dataReporte;
    this.isLoading = false;

  }

  exportExcel() {

  let element: HTMLElement | null = document.getElementById('excel-table');


    const reporteExcel = this.clienteReporte.map((dato: any) => {
     return {
 
       "TIPODOC": dato.tipoDoc,
       "FECHA": dato.fecha,
       "FOLIO": dato.folio,
       "MONTO": dato.monto,
       "RETIRADO DE": dato.retiradoDe,
       "FORMA DE PAGO": dato.formaDePago,
       "DESTINO": dato.destino,
       "CONCEPTO DIVERSO": dato.conceptoDiverso,
       "SALDO": dato.saldoFinal,
     
     };
   });

    this.apiExcel.exportExcelX(element,reporteExcel,"Reporte de Gastos", this.cliente.toUpperCase() + this.fechaInicial + this.fechaFinal);
  }

  exportPDF() {
    let element: HTMLElement | null = document.getElementById('excel-table-export');
    this.apiExcel.exportPDF(element);
  }


}
