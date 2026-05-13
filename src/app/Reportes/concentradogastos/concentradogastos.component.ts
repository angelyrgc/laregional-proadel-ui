import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Filter } from 'src/app/models/filter';
import * as XLSX from 'xlsx';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiReportesClientesService } from 'src/app/services/api-reportes-clientes.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-concentradogastos',
    templateUrl: './concentradogastos.component.html',
    styleUrls: ['./concentradogastos.component.scss'],
    standalone: false
})



export class ConcentradogastosComponent implements OnInit {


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
      Usuario: "",
      FechaInicial: this.fechaInicial,
      FechaFinal: this.fechaFinal
    }
   
    this.cliente = filters.Usuario;
    this.fechaInicial = filters.FechaInicial;
    this.fechaFinal = filters.FechaFinal;

    if (filters.FechaInicial === undefined || filters.FechaInicial === null || filters.FechaFinal === '') {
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
      this.apiReporte.getData(filters, '/concentradogastos').subscribe(res=> {
        this.dataReporte = res.dataActual;
        this.clienteReporte = this.dataReporte;
        
      })
      this.isLoading = false;
    }, 500);
   
    
  }

  valoresAcumulados(dataReporte: any) {

    let sum = this.userData[0].saldoInicial


    let totalesAcum: number[] = []
    for (let i = 0; i < dataReporte.length; i++) {
      sum += dataReporte[i].saldo;
      dataReporte[i]["saldoFinal"] = sum;
      totalesAcum.push(sum)
    } 

    this.clienteReporte = dataReporte;
    this.isLoading = false;

  }

  exportExcel() {

    
    const concentradoGastos = this.clienteReporte.map((dato: any) => {
        return {
          TIPODOC: dato.tipoDoc,
          FECHA: dato.fecha,
          MONTO: dato.monto,
          CONCEPTO: dato.conceptoDiverso,
          RETIRADODE: dato.retiradoDe,
          DESTINO: dato.destino
        };
      });
      
  
   
    this.apiExcel.exportExcelConcentrado(concentradoGastos,"Concentrado de Gastos", this.cliente.toUpperCase() + this.fechaInicial + this.fechaFinal);
  

}

  

  exportPDF() {
    
    let element: HTMLElement | null = document.getElementById('excel-table-export');
    this.apiExcel.exportPDF(element);
  }



}
