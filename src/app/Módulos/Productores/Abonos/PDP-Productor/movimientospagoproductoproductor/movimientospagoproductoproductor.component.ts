import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiPDPProductorService } from 'src/app/services/api-pdpproductor.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientospagoproductoproductor',
    templateUrl: './movimientospagoproductoproductor.component.html',
    styleUrls: ['./movimientospagoproductoproductor.component.scss'],
    standalone: false
})
export class MovimientospagoproductoproductorComponent {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','cliente','cantidad','codigo','concepto','precio','merma','impuesto','importe','total','estado','responsable','horaIn','fechaReal','horaMod']
  isLoading!: boolean;

  constructor(
    private apiMovimientosCredito : ApiPDPProductorService,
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
    this.apiMovimientosCredito.getCredito().subscribe((response : any)=> {
      this.listacredito = response;
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos Pago Producto","Movimientos Pago Producto");
  }

  seleccionarFila(event: MouseEvent, elemento: any) {
    const filas = document.querySelectorAll('.fila-seleccionada');
    filas.forEach(fila => fila.classList.remove('fila-seleccionada'));
    
    const celda = event.target as HTMLElement;
    if (celda.tagName === 'TD') {
      const celdas = celda.parentElement?.querySelectorAll('td');
      celdas?.forEach(celda => celda.classList.add('fila-seleccionada'));
    }

    console.log(elemento);

  }
}
