import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiMovimientosCreditoService } from 'src/app/services/api-movimientos-credito.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientoscredito',
    templateUrl: './movimientoscredito.component.html',
    styleUrls: ['./movimientoscredito.component.scss'],
    standalone: false
})


export class MovimientoscreditoComponent implements OnInit {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','cliente','cantidad','codigo','concepto','precio','importe','total','destino','bultos','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;
  
  constructor(
    private apiMovimientosCredito : ApiMovimientosCreditoService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService

  ) {

    
   }

  ngOnInit(): void {
    this.isLoading = true;
    
      this.getCredito();
      
    

  }


  getCredito() {
    this.apiMovimientosCredito.getMovimientosCredito().subscribe(response => {
      this.listacredito = response.data;
      if (response.exito === 1) {
        this.isLoading = false;
      }
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    console.log(element);
    this.apiExcel.exportExcel(element,"Movimientos de Crédito","Movimientos de Crédito");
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