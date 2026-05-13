import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivedialogComponent } from 'src/app/activedialog/activedialog.component';
import { InactivedialogComponent } from 'src/app/inactivedialog/inactivedialog.component';
import { SaldototaldialogComponent } from 'src/app/saldototaldialog/saldototaldialog.component';
import { ExportexcelService } from 'src/app/services/exportexcel.service';
import { InhabilitarService } from 'src/app/services/inhabilitar.service';
import { SaldototalService } from 'src/app/services/saldototal.service';
import { DeleteProductoDialogComponent } from '../../deleteproductodialog/deleteproductodialog.component';
import { ModifyManiobrasDialog } from '../../modifymaniobrasdialog/modifymaniobrasdialog.component';
import { NewProductoDialog } from '../../newproductodialog/newproductodialog.component';
import { PrecioProductoDialog } from '../../precioproductodialog/precioproductodialog.component';

import { ApiContadoresService } from 'src/app/services/api-contadores.service';
import { NewdialogcontadorComponent } from '../newdialogcontador/newdialogcontador.component';
import { DeletedialogcontadorComponent } from '../deletedialogcontador/deletedialogcontador.component';
import { ModifydialogcontadorComponent } from '../modifydialogcontador/modifydialogcontador.component';

@Component({
    selector: 'app-catalogocontadores',
    templateUrl: './catalogocontadores.component.html',
    styleUrls: ['./catalogocontadores.component.scss'],
    standalone: false
})
export class CatalogocontadoresComponent {
  public listaproducto!: any[]
//  public columnasproducto: string[] = ['codigo','descripcion','unidad','precio', 'precioCarga', 'precioDescarga', 'precioCargaDescarga','existencias','entradas','salidas','inventarioInicial','estado']
isLoading!: boolean;
public columnasproducto: string[] = ['codigo','nombre','telefono','correo']

  constructor(
    private apiContador : ApiContadoresService,
    private dialog: MatDialog,
    private apiExcel: ExportexcelService,
    public saldo: SaldototalService,
    public inactive : InhabilitarService,

  ) { }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getProductos();
      this.isLoading = false;
    }, 500);
  }

  getProductos() {
    this.apiContador.getContador().subscribe(response => {
      this.listaproducto = response.data;
    }
      )
  }

 

  openAdd() {
    const dialogNewProducto = this.dialog.open(NewdialogcontadorComponent, {
      width: ' 300px'
    });
    dialogNewProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openDelete() {
    const dialogDeleteProducto = this.dialog.open(DeletedialogcontadorComponent, {
      width: ' 300px'
    });
    dialogDeleteProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openModifyC(dato: string) {
    const dialogPrecioProducto = this.dialog.open(ModifydialogcontadorComponent, {
      width: ' 300px',
      data: dato
    });
    dialogPrecioProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }





  exportTotalExcel() {


    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Catálogo de Contadores","Catálogo de Productos");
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
