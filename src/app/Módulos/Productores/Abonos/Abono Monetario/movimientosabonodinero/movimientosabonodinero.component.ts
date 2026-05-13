import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiAbonoDineroService } from 'src/app/services/api-abono-dinero.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientosabonodinero',
    templateUrl: './movimientosabonodinero.component.html',
    styleUrls: ['./movimientosabonodinero.component.scss'],
    standalone: false
})
export class MovimientosabonodineroComponent {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','cliente','formaPago','banco','importe','conceptoDiverso','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;

  constructor(
    private apiCobranza : ApiAbonoDineroService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService

  ) {

    
   }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getCredito();
      this.isLoading = false;
    },500 )
    
  }


  getCredito() {
    this.apiCobranza.getCobranza().subscribe((response : any)=> {
      this.listacredito = response;
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos Abono Monetario","Movimientos Abono Monetario");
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
