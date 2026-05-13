import { ThisReceiver } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Choferes } from 'src/app/models/choferes';
import { Filter } from 'src/app/models/filter';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiReportesClientesService } from 'src/app/services/api-reportes-clientes.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-reportemaniobristas',
    templateUrl: './reportemaniobristas.component.html',
    styleUrls: ['./reportemaniobristas.component.scss'],
    standalone: false
})
export class ReportemaniobristasComponent implements OnInit {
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
  public saldoAnterior!: number;
  isLoading!: boolean;
    
  choferes: Choferes[] = [
    {value: 'jorge', viewValue: 'JORGE'},
    {value: 'albino', viewValue: 'ALBINO'},
    {value: 'franco', viewValue: 'FRANCO'},
    {value: 'otros', viewValue: 'OTROS'}
  ];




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
     
      this.isLoading = false;
    }, 500);
  
 
   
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
      this.apiReporte.getData(filters, '/reportmaniobristas').subscribe(res=> {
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
    let sum = 0;
    


    for (let i = 0; i < dataReporte.length; i++) {
      sum += dataReporte[i].importe;
      dataReporte[i]["saldoFinal"] = sum;
      totalesAcum.push(sum)
    } 

    this.saldoInicial = totalesAcum[dataReporte.length - 1]

    this.saldoActual =  this.saldoInicial;
    this.clienteReporte = dataReporte;
    this.isLoading = false;

  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table-export');
    
    const reporteExcel = this.clienteReporte.map((dato: any) => {
      return {
  
        'TIPODOC': dato.tipoDoc,
        'FECHA': dato.fecha,
        'FOLIO': dato.folio,
        'CONCEPTO': dato.concepto,
        'MANIOBRA': dato.maniobra,
        'TARIFA': dato.tarifa,
        'IMPORTE': dato.importe,
        'SALDO TOTAL': dato.saldoFinal
        
      
      };
    });
 
    
    this.apiExcel.exportExcelX(element,reporteExcel,"Reporte de Maniobristas", this.cliente.toUpperCase() + this.fechaInicial + this.fechaFinal);
  }

  exportPDF() {
    let element: HTMLElement | null = document.getElementById('excel-table-export');
    this.apiExcel.exportPDF(element);
  }



}
