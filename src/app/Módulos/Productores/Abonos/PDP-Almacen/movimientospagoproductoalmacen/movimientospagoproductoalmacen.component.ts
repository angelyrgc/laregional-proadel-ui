import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiPDPAlmacenService } from 'src/app/services/api-pdpalmacen.service';
import { ApiPDPProductorService } from 'src/app/services/api-pdpproductor.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientospagoproductoalmacen',
    templateUrl: './movimientospagoproductoalmacen.component.html',
    styleUrls: ['./movimientospagoproductoalmacen.component.scss'],
    standalone: false
})
export class MovimientospagoproductoalmacenComponent {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','cliente','cantidad','codigo','concepto','precio','importe','total','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;

  constructor(
    private apiMovimientosCredito : ApiPDPAlmacenService,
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
    this.apiExcel.exportExcel(element,"Movimientos Entrada Almacén","Movimientos Entrada Almacén");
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
