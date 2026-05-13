import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiDevVentaService } from 'src/app/services/api-dev-venta.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientosdevventa',
    templateUrl: './movimientosdevventa.component.html',
    styleUrls: ['./movimientosdevventa.component.scss'],
    standalone: false
})
export class MovimientosdevventaComponent implements OnInit {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','cliente','cantidad','codigo','concepto','precio','importe','total','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;
  
  constructor(
    private apiDevVenta : ApiDevVentaService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService

  ) {

    
   }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getContado();
      this.isLoading = false;
    }, 500);
    
  }


  getContado() {
    this.apiDevVenta.getDevVenta().subscribe((response : any)=> {
      this.listacredito = response;
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos de Devolución","Movimientos de Devolución");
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
