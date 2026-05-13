import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiPorAplicarService } from 'src/app/services/api-por-aplicar.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientosporabonar',
    templateUrl: './movimientosporabonar.component.html',
    styleUrls: ['./movimientosporabonar.component.scss'],
    standalone: false
})
export class MovimientosporabonarComponent {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','tipoDePago','codigo','bancoDestino','formaPago','importe','conceptoDiverso','estado','responsable','horaIn','horaMod']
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
    this.apiTransferencias.getPorAbonar().subscribe((response : any)=> {
      this.listacredito = response;
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos Por Abonar","Movimientos por Abonar");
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
