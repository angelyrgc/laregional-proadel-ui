import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiPorAplicarService } from 'src/app/services/api-por-aplicar.service';
import { ApiTransferenciasService } from 'src/app/services/api-transferencias.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientosporaplicar',
    templateUrl: './movimientosporaplicar.component.html',
    styleUrls: ['./movimientosporaplicar.component.scss'],
    standalone: false
})
export class MovimientosporaplicarComponent {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','bancoOrigen','bancoDestino','formaPago','importe','conceptoDiverso','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;
  
  constructor(
    private apiTransferencias : ApiPorAplicarService,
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
    this.apiTransferencias.getTransferencias().subscribe((response : any)=> {
      this.listacredito = response;
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos Por Aplicar","Movimientos por Aplicar");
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
