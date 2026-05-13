import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiTransferenciasService } from 'src/app/services/api-transferencias.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientostransferencias',
    templateUrl: './movimientostransferencias.component.html',
    styleUrls: ['./movimientostransferencias.component.scss'],
    standalone: false
})
export class MovimientostransferenciasComponent implements OnInit {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','bancoOrigen','bancoDestino','formaPago','importe','conceptoDiverso','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;
  
  constructor(
    private apiTransferencias : ApiTransferenciasService,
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
    this.apiExcel.exportExcel(element,"Movimientos de Transferencias","Movimientos de Transferencias");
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
