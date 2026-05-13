import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiComprasService } from 'src/app/services/api-compras.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientoscompras',
    templateUrl: './movimientoscompras.component.html',
    styleUrls: ['./movimientoscompras.component.scss'],
    standalone: false
})
export class MovimientoscomprasComponent implements OnInit {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','cliente','cantidad','codigo','concepto','precio','importe','total','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;
  
  constructor(
    private apiMovimientosCompras : ApiComprasService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService

  ) {

    
   }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getCredito();
      this.isLoading = false;
    }, 500);
    
  }


  getCredito() {
    this.apiMovimientosCompras.getCompras().subscribe((response : any)=> {
      this.listacredito = response;
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos de Compras","Movimientos de Compras");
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
