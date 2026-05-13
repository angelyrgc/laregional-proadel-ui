import { Component, NgModule, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Filter } from 'src/app/models/filter';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiReportesClientesService } from 'src/app/services/api-reportes-clientes.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';


@Component({
    selector: 'app-temporada-productor',
    templateUrl: './temporada-productor.component.html',
    styleUrls: ['./temporada-productor.component.scss'],
    standalone: false
})



export class TemporadaProductorComponent implements OnInit{

  constructor(
    private apiReporte: ApiReportesClientesService,
    private apiGeneralService: ApiGeneralDataService,
    private snackBar: MatSnackBar,
    private apiExcel: ExportexcelService,
    
    

  ) {}
  
  
  public clienteReporte!:any;
  public dataReporte!: any;
  public name = [{nombre: '', existencias: '', entradas: '', salidas: '', cargos: '', abonos: '', saldoActual: ''}]
  public saldoActual!: number;
  public saldosTotales: any;
  public producto!: string;
  public saldoInicial!: number;
  public fechaInicial!: any;
  public fechaFinal!: any;
  public productoReporte!:any;
  public codigos!: any;
  public codigo!: any;
  public year!: any;
  public initialDate!: any;
  public finalDate!:any;
  public lastData = [
    {
      lote: ''
    }
  ]
  public userData  = [
  {
    nombre: '',
  temporada: '',
lote: ''}]
dataReport!: any;
    

lote!: any;

  public cantidadVenta!: any;
  public precioCompra!: any;
  public montoCompra!: any;
  public montoVenta!: any;
  public utilidad!: any;
  public precioVenta!: any;
  isLoading!: boolean;
    nombre: any = '';
  public dataReporteAnterior!: any;
 fechas!: any;

  activeTab: string = 'tabla1';

  ngOnInit(): void {
    this.getCodigos();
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

    this.apiExcel.exportExcelX(element,reporteExcel,"Reporte de Temporada", this.producto.toUpperCase() + this.fechaInicial + this.fechaFinal);
  }

  exportPDF() {
    let element: HTMLElement | null = document.getElementById('excel-table-export');
    this.apiExcel.exportPDF(element);
  }

  filters() {

    
    var fI = this.fechaInicial.split('/');
    var fF = this.fechaFinal.split('/');

    var fechaInicial = `${fI[1]}/${fI[0]}/${fI[2]}`
    var fechaFinal = `${fF[1]}/${fF[0]}/${fF[2]}`

    const filters: Filter = {
      Usuario: this.lastData[0].lote,
      FechaInicial: fechaInicial,
      FechaFinal: fechaFinal,
    }

    if (this.codigo === undefined || this.codigo === '') {
      window.alert("Ingresa un productor");
      
    }
    else if (this.year === undefined || this.year === '') {
      window.alert("Ingresa una fecha inicial");
   
    }
    
    else {

      if (this.activeTab === 'tabla1') {
        this.getData(filters, '/reportproducto', '/catalogoproductos',this.lastData[0].lote);
      }

      else if (this.activeTab === 'tabla2') {
      }

      this.getData(filters, '/reportproductor', '/catalogoproductores',this.codigo)
      
    }

   

  }
  

  valoresAcumulados(dataReporte: any, dataReporteAnterior: any, dataReport: any) {

    let saldo = 0;
    let totalesAcum: number[] = []
    console.log(dataReport);
    if (this.activeTab === 'tabla1') {

      let saldo = 0;
      let totalesAcum: number[] = []
      let sum = dataReport[0].inventarioInicial;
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




    else if (this.activeTab === 'tabla2') {

      let sum = this.dataReport[0].saldoInicial;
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
    
   
  }


  getData(filters: Filter, report: string ,catalog: string, code: string) {
    this.apiGeneralService.getCatalogos(catalog).subscribe(res => {
      console.log("INFO1");
    console.log(res.data);
    this.getFilters(res, filters, report, catalog, code);
    })


  }

  getFilters(res: any, filters: Filter, report: string, catalog: string, code: string) {
    console.log("INFO2");
    console.log(res.data, code);

    this.dataReport = res.data.filter((codigo: any) => codigo.codigo === code);
    console.log("INFO3");
    console.log(this.dataReport);
    this.generateReporte(filters, report, this.dataReport)
    
  }


  getSaldos() {
    this.apiGeneralService.getCatalogos('/nuevatemporada').subscribe(res => {
      this.userData = res.data.filter((codigo: any) => codigo.productor === this.codigo);
    })

    this.getName();
  }

  getName() {
    this.apiGeneralService.getCatalogos('/catalogoproductores').subscribe(res => {
      this.name = res.data.filter((codigo: any) => codigo.codigo === this.codigo);

    })

    
  }

  getCodigos() {
    this.apiGeneralService.getCatalogos('/catalogoproductores').subscribe(res => {
      this.codigos = res.data;
    })
  }

  getLotes() {
   

      this.lastData = this.userData.filter((year: any) => year.temporada === this.year);

      this.apiGeneralService.getTemporadas().subscribe((desc: any)=> {
        if (this.year == undefined) {
          this.fechaFinal = [' ']
          this.fechaInicial = [' ']
        }
        else {
          this.fechas = desc.data.filter((codigo: any) => codigo.temporada === this.year);
          this.fechaFinal = this.fechas[0].fechaFinal;
          this.fechaInicial = this.fechas[0].fechaInicial;
        }
        
        
      })
    
  }

  nuevo() {
    window.location.reload();
  }
  

  generateReporte(filters: Filter, reporte: string, dataReport: any) {
    console.log("INFO4");
    console.log(filters, reporte, dataReport);
    this.isLoading = true;
    setTimeout(() => {
      this.apiReporte.getData(filters, reporte).subscribe(res=> {
        console.log(this.dataReport);
        this.dataReporte = res.dataActual;
        this.dataReporteAnterior = res.dataAnterior;
        console.log(this.dataReporte, this.dataReporteAnterior);
        this.valoresAcumulados(this.dataReporte, this.dataReporteAnterior, dataReport);
      })
      this.isLoading = false;
    }, 500);

   
  }



}


