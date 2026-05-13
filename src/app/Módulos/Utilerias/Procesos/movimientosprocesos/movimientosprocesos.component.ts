import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiProcesosService } from 'src/app/services/api-procesos.service';
import { DeleteProcesoDialogComponent } from '../deleteprocesodialog/deleteprocesodialog.component';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientosprocesos',
    templateUrl: './movimientosprocesos.component.html',
    styleUrls: ['./movimientosprocesos.component.scss'],
    standalone: false
})
export class MovimientosprocesosComponent implements OnInit {

  public listacredito!:any[]
  public columnascredito: string[] = ['tipoDoc','fecha','folio','entradaSalida','cantidad','codigo','concepto','conceptoDiverso','estado','responsable','horaIn','horaMod']
  isLoading!: boolean;
    
  constructor(
    private apiMovimientosProcesos : ApiProcesosService,
    public dialog: MatDialog,
    private snackBar: MatSnackBar,
    private apiExcel: ExportexcelService

  ) {

    
   }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getProceso();
      this.isLoading = false;
    }, 500);
   
  }


  getProceso() {
    this.apiMovimientosProcesos.getProcesos().subscribe((response : any)=> {
      this.listacredito = response;
    })
  }
  

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos de Procesos","Movimientos de Procesos");
  }

  deleteProceso() {
    const newDialogDelete = this.dialog.open(DeleteProcesoDialogComponent, {
      width: '300'
    });
  
    newDialogDelete.afterClosed().subscribe(result => {
      if (result.exito === 1) {
        window.alert("Nota de proceso eliminada")
        this.getProceso();
      }
      else {
        window.alert("Este f no existe")
      }
  
    })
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
