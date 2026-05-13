import { Component, Input, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Filter } from 'src/app/models/filter';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiReportesClientesService } from 'src/app/services/api-reportes-clientes.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';
import * as XLSX from 'xlsx';

@Component({
    selector: 'app-reporteproducto',
    templateUrl: './reporteproducto.component.html',
    styleUrls: ['./reporteproducto.component.scss'],
    standalone: false
})
export class ReporteproductoComponent implements OnInit {

  public dataReporte!: any;
  public saldoActual!: number;
  public saldosTotales: any;
  public producto!: string;
  public saldoInicial!: number;
  public fechaInicial!: any;
  public fechaFinal!: any;
  public productoReporte!:any;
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
    this.apiGeneralService.getCatalogos('/catalogoproductos').subscribe(res => {
      this.codigos = res.data;
      return this.codigos;
    })
  }

  getSaldos() {
    this.apiGeneralService.getCatalogos('/catalogoproductos').subscribe(res => {
      this.userData = res.data.filter((codigo: any) => codigo.codigo === this.codigo);
    })
  }

  filters() {

    
    const filters: Filter = {
      Usuario: this.codigo,
      FechaInicial: this.fechaInicial,
      FechaFinal: this.fechaFinal
    }

  
   
    this.producto = filters.Usuario;
    this.fechaInicial = filters.FechaInicial;
    this.fechaFinal = filters.FechaFinal;
    if (filters.Usuario === undefined || filters.Usuario === '') {
      window.alert("Ingresa un producto");
     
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
      this.apiReporte.getData(filters, '/reportproducto').subscribe(res=> {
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
    let sum = this.userData[0].inventarioInicial;
    for (let i = 0; i < dataReporteAnterior.length; i++) {
      sum += dataReporteAnterior[i].existenciasTotales;
    }

    this.saldoInicial = sum;

    for (let i = 0; i < dataReporte.length; i++) {
      sum += dataReporte[i].existenciasTotales;
      saldo += dataReporte[i].existenciasTotales;
      dataReporte[i]["existenciasTotales"] = sum;
      totalesAcum.push(sum)
    } 

    this.saldoActual = saldo + this.saldoInicial;
    this.productoReporte = dataReporte;

    this.isLoading = false;
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');


    const reporteExcel = this.productoReporte.map((dato: any) => {
     return {

      'TIPODOC': dato.tipoDoc,
      'FECHA': dato.fecha,
      'FOLIO': dato.folio,
      'CLIENTE/PROVEEDOR': dato.cliente,
      'CANTIDAD ENTRADA': dato.cantidadEntrada,
      'CANTIDAD SALIDA': dato.cantidadSalida,
      'PRECIO': dato.precio,
      'EXISTENCIAS TOTALES': dato.existenciasTotales,
      
      
     
     };
   });
    this.apiExcel.exportExcelX(element,reporteExcel,"Reporte de Producto", this.producto.toUpperCase() + this.fechaInicial + this.fechaFinal);
  }

  exportPDF() {
    let element: HTMLElement | null = document.getElementById('excel-table-export');
    this.apiExcel.exportPDF(element);
  }



}
