import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Filter } from 'src/app/models/filter';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiReportesClientesService } from 'src/app/services/api-reportes-clientes.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-reporterentas',
    templateUrl: './reporterentas.component.html',
    styleUrls: ['./reporterentas.component.scss'],
    standalone: false
})
export class ReporterentasComponent implements OnInit {



  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      
      this.isLoading = false;
    }, 500);
  }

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


  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','prestatario','formaPago','banco','importe','conceptoDiverso','estado','responsable','horaIn','horaMod']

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
      this.apiReporte.getData(filters, '/reporterentas').subscribe((res: { dataActual: any; })=> {
        this.listacredito = res.dataActual;
  
  
        
      })
      this.isLoading = false;
    }, 500);

  
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Reporte de Rentas", this.cliente.toUpperCase() + this.fechaInicial + this.fechaFinal);
  }

  exportPDF() {
    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportPDF(element);
  }

  seleccionarFila(event: MouseEvent, elemento: any) {
    const filas = document.querySelectorAll('.fila-seleccionada');
    filas.forEach(fila => fila.classList.remove('fila-seleccionada'));
    
    const celda = event.target as HTMLElement;
    if (celda.tagName === 'TD') {
      const celdas = celda.parentElement?.querySelectorAll('td');
      celdas?.forEach(celda => celda.classList.add('fila-seleccionada'));
    }

  }

}
