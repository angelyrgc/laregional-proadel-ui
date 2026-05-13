import { Component, OnInit } from '@angular/core';
import { Filter } from '../../models/filter';
import { ApiReportesClientesService } from '../../services/api-reportes-clientes.service';
import * as XLSX from 'xlsx';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ExportexcelService } from 'src/app/services/exportexcel.service';


@Component({
    selector: 'app-reporteprestatario',
    templateUrl: './reporteprestatario.component.html',
    styleUrls: ['./reporteprestatario.component.scss'],
    standalone: false
})
export class ReporteprestatarioComponent implements OnInit {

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
  ) { 

  }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getCodigos();
      this.isLoading = false;
    }, 500);
 
   
  }

  getCodigos() {
    this.apiGeneralService.getCatalogos('/catalogoprestatarios').subscribe(res => {
      this.codigos = res.data;
      console.log(this.codigos);
      return this.codigos;
      
    })
  }

  getSaldos() {
    this.apiGeneralService.getCatalogos('/catalogoprestatarios').subscribe(res => {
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
    else if (filters.FechaInicial === undefined || filters.FechaInicial === null || filters.FechaFinal === '') {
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
      this.apiReporte.getData(filters, '/reportprestatario').subscribe(res=> {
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
      sum += dataReporteAnterior[i].saldoTotal;
     
    }

    this.saldoInicial = sum;

    for (let i = 0; i < dataReporte.length; i++) {
      sum += dataReporte[i].saldoTotal;
      saldo += dataReporte[i].saldoTotal;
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

      'TIPODOC': dato.tipoDoc,
      'FECHA': dato.fecha,
      'FOLIO': dato.folio,
      'BANCO': dato.banco,
      'FORMA DE PAGO': dato.formaDePago,
      'CONCEPTO': dato.concepto,
      'PAGOS': dato.pagos,
      'PRESTAMOS': dato.prestamos,
      'SALDO TOTAL': dato.saldoFinal
      
     
     };
   });


    this.apiExcel.exportExcelX(element,reporteExcel,"Reporte de Prestatario", this.cliente.toUpperCase() + this.fechaInicial + this.fechaFinal);
  }

  exportPDF() {
    let element: HTMLElement | null = document.getElementById('excel-table-export');
    this.apiExcel.exportPDF(element);
  }

}
