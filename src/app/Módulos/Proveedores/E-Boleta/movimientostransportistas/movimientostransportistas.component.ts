import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiTransporteService } from 'src/app/services/api-transporte.service';
import { ApiTransportistasService } from 'src/app/services/api-transportistas.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientostransportistas',
    templateUrl: './movimientostransportistas.component.html',
    styleUrls: ['./movimientostransportistas.component.scss'],
    standalone: false
})
export class MovimientostransportistasComponent implements OnInit {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','folioCompra','lineaTransportista','proveedor','chofer','peso','tarifa','importe','total','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;
  
  constructor(
    private apiMovimientosTransporte : ApiTransporteService,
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
    this.apiMovimientosTransporte.getTransporte().subscribe((response : any)=> {
      this.listacredito = response;
      console.log(this.listacredito);
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos de Bancos","Movimientos de Bancos");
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
