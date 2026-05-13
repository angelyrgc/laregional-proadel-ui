import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiPrestamoDineroService } from 'src/app/services/api-prestamo-dinero.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientosprestamosdinero',
    templateUrl: './movimientosprestamosdinero.component.html',
    styleUrls: ['./movimientosprestamosdinero.component.scss'],
    standalone: false
})
export class MovimientosprestamosdineroComponent {
  
  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','cliente','formaPago','banco','importe','conceptoDiverso','estado','responsable','horaIn','horaMod']

  isLoading!: boolean;
  constructor(
    private apiCobranza : ApiPrestamoDineroService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService

  ) {

    
   }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getCredito();
      this.isLoading = false;
    },500) 
    
  }


  getCredito() {
    this.apiCobranza.getCredito().subscribe((response : any)=> {
      this.listacredito = response;
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos Préstamo Monetario","Movimientos Préstamo Monetario");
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
