import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiPagoProveedoresService } from 'src/app/services/api-pago-proveedores.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientospagoproveedores',
    templateUrl: './movimientospagoproveedores.component.html',
    styleUrls: ['./movimientospagoproveedores.component.scss'],
    standalone: false
})
export class MovimientospagoproveedoresComponent implements OnInit {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','prestatario','formaPago','banco','importe','conceptoDiverso','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;

  constructor(
    private apiPagoProveedor : ApiPagoProveedoresService,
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
    this.apiPagoProveedor.getPagoProveedores().subscribe((response : any)=> {
      this.listacredito = response;
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos de Pago a Proveedor","Movimientos de Pago a Proveedor");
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
