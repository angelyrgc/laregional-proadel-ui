import { Component, OnInit } from '@angular/core';
import { ApiManiobrasService } from 'src/app/services/api-maniobras.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';

@Component({
    selector: 'app-movimientos-maniobras',
    templateUrl: './movimientos-maniobras.component.html',
    styleUrls: ['./movimientos-maniobras.component.scss'],
    standalone: false
})
export class MovimientosManiobrasComponent implements OnInit {

  notaManiobra!: any;

  constructor(
    private apiManiobra : ApiManiobrasService,
    private apiExcel: ExportexcelService
  ) { }

  ngOnInit(): void {
    this.getManiobra();
  }

  public listaManiobras!:any[]
  public columnasManiobra: string[] = ['tipoDoc','fecha','folio','cliente','tipoDeNota','folioDeNota','cantidad','codigo','concepto','chofer','maniobra','tarifa','importe','bultos','estado','responsable','horaIn','horaMod']

  getManiobra() {
    this.apiManiobra.getMovimientosManiobras().subscribe((data: any)=> {
      this.listaManiobras = data;
      console.log(this.listaManiobras);
    })
  }

  exportExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Movimientos de Contado","Movimientos de Contado");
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

