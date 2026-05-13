import { Component, OnInit } from '@angular/core';
import { Filter } from '../../models/filter';
import { ApiReportesClientesService } from '../../services/api-reportes-clientes.service';
import * as XLSX from 'xlsx';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-reporteutilidad',
    templateUrl: './reporteutilidad.component.html',
    styleUrls: ['./reporteutilidad.component.scss'],
    standalone: false
})
export class ReporteutilidadComponent implements OnInit {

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
  public cantidadVenta!: any;
  public precioCompra!: any;
  public montoCompra!: any;
  public montoVenta!: any;
  public utilidad!: any;
  public precioVenta!: any;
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
      this.apiReporte.getData(filters, '/reportutilidad').subscribe(res=> {
        this.dataReporte = res.dataActual;
        this.valoresAcumulados(this.dataReporte);
        
      })
      this.isLoading = false;
    }, 500);

    
    
  }

  valoresAcumulados(dataReporte: any) {

    let sum = 0;
    let t = 0;
    let totalesAcum: number[] = []
    let totalProm: number[] = []

    for (let i = 0; i < dataReporte.length; i++) {
      sum += dataReporte[i].cantidad;
      console.log(sum);
      t+= dataReporte[i].importe;
      dataReporte[i]["existenciasTotales"] = sum;
      dataReporte[i]["totales"] = t;
      totalesAcum.push(sum)
      totalProm.push(t);
      
    } 

    

    var tLength = totalProm.length;
    var length = totalesAcum.length;
    this.cantidadVenta = totalesAcum[length-1];
    this.precioVenta = totalProm[tLength-1];
    this.montoCompra = this.precioCompra * this.cantidadVenta;
    this.utilidad = this.precioVenta - this.montoCompra;
    this.productoReporte = dataReporte;
    this.isLoading = false;

  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');


    const reporteExcel = this.productoReporte.map((dato: any) => {
     return {

      'TIPODOC':dato.tipoDoc,
      'FECHA':dato.fecha,
      'FOLIO':dato.folio,
      'CLIENTE':dato.cliente,
      'CANTIDAD':dato.cantidad ,
      'CÓDIGO':dato.codigo,
      'CONCEPTO':dato.concepto,
      'PRECIO':dato.precio,
      'IMPORTE':dato.importe,

     
     };
   });

    this.apiExcel.exportExcelX(element,reporteExcel,"Reporte de Utilidad", this.producto.toUpperCase() + this.fechaInicial + this.fechaFinal);
  }

  exportPDF() {
    let element: HTMLElement | null = document.getElementById('excel-table-export');
    this.apiExcel.exportPDF(element);
  }




}
