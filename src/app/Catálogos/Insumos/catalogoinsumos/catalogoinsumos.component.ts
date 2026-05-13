import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivedialogComponent } from 'src/app/activedialog/activedialog.component';
import { InactivedialogComponent } from 'src/app/inactivedialog/inactivedialog.component';
import { SaldototaldialogComponent } from 'src/app/saldototaldialog/saldototaldialog.component';
import { ApiInsumosService } from 'src/app/services/api-insumos.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';
import { InhabilitarService } from 'src/app/services/inhabilitar.service';
import { SaldototalService } from 'src/app/services/saldototal.service';
import { DeleteProductoDialogComponent } from '../../Productos/deleteproductodialog/deleteproductodialog.component';
import { ModifyManiobrasDialog } from '../../Productos/modifymaniobrasdialog/modifymaniobrasdialog.component';
import { NewProductoDialog } from '../../Productos/newproductodialog/newproductodialog.component';
import { PrecioProductoDialog } from '../../Productos/precioproductodialog/precioproductodialog.component';
import { NewinsumodialogComponent } from '../newinsumodialog/newinsumodialog.component';
import { DeleteinsumodialogComponent } from '../deleteinsumodialog/deleteinsumodialog.component';
import { PrecioinsumodialogComponent } from '../precioinsumodialog/precioinsumodialog.component';
import { ModifyInsumoComponent } from '../modify-insumo/modify-insumo.component';

@Component({
    selector: 'app-catalogoinsumos',
    templateUrl: './catalogoinsumos.component.html',
    styleUrls: ['./catalogoinsumos.component.scss'],
    standalone: false
})
export class CatalogoinsumosComponent {

  public listaproducto!: any[]
//  public columnasproducto: string[] = ['codigo','descripcion','unidad','precio', 'precioCarga', 'precioDescarga', 'precioCargaDescarga','existencias','entradas','salidas','inventarioInicial','estado']

public columnasproducto: string[] = ['codigo','descripcion','unidad','precio','existencias','entradas','salidas','inventarioInicial','estado']
isLoading!: boolean;

  constructor(
    private apiProducto : ApiInsumosService,
    private dialog: MatDialog,
    private apiExcel: ExportexcelService,
    public saldo: SaldototalService,
    public inactive : InhabilitarService,

  ) { }

  ngOnInit(): void {
    this.getProductos();
  }

  getProductos() {
    this.isLoading = true;
    setTimeout(() => {
      this.apiProducto.getProducto().subscribe(response => {
        this.listaproducto = response.data;
        
      }
      
        )

        this.isLoading = false;
    }, 500)
    
  }

  total() {
    var sum = 0;

    for (let element in this.listaproducto) {
      
      sum += this.listaproducto[element].saldoActual;
      this.saldo.saldoTotal = sum;
      
    }

    const dialogSaldo = this.dialog.open(SaldototaldialogComponent, {
      width: '300',
      data: {
        saldo: sum
    }
    });
    dialogSaldo.afterClosed().subscribe(res => {
      this.getProductos();
    })
    

  }

  openAdd() {
    const dialogNewProducto = this.dialog.open(NewinsumodialogComponent, {
      width: '300'
    });
    dialogNewProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openDelete() {
    const dialogDeleteProducto = this.dialog.open(DeleteinsumodialogComponent, {
      width: '300'
    });
    dialogDeleteProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openEdit() {
    const dialogDeleteProducto = this.dialog.open(ModifyInsumoComponent, {
      width: '300'
    });
    dialogDeleteProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openModifyR() {
    const dialogPrecioProducto = this.dialog.open(PrecioProductoDialog, {
      width: '300'
    });
    dialogPrecioProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openModifyP() {
    const dialogPrecioProducto = this.dialog.open(PrecioinsumodialogComponent, {
      width: '300'
    });
    dialogPrecioProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openModifyM() {
    const dialogModifyManiobra = this.dialog.open(ModifyManiobrasDialog, {
      width: '300'
    });
    dialogModifyManiobra.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }


  exportTotalExcel() {


    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Catálogo de Insumos","Catálogo de Insumos");
  }

  exportPartialExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    let table = element as HTMLTableElement;
    let selectedColumns = [' CÓDIGO ', ' EXISTENCIAS '];
    let newTable = document.createElement('table');

    let headerRow = document.createElement('tr');
    for (let i = 0; i < table.rows[0].cells.length; i++) {
    let headerCell = table.rows[0].cells[i];
   
    if (selectedColumns.includes(headerCell.innerHTML)) {
        let newHeaderCell = document.createElement('th');
        newHeaderCell.innerHTML = headerCell.innerHTML;
        
        headerRow.appendChild(newHeaderCell);
    }
    }
    
    newTable.appendChild(headerRow);

    // Crear filas con datos de las columnas seleccionadas
    for (let i = 1; i < table.rows.length; i++) {
        let dataRow = document.createElement('tr');
        for (let j = 0; j < table.rows[i].cells.length; j++) {
            let dataCell = table.rows[i].cells[j];

            if (selectedColumns.includes(table.rows[0].cells[j].innerHTML)) {
              
                let newDataCell = document.createElement('td');
                newDataCell.innerHTML = dataCell.innerHTML;
                dataRow.appendChild(newDataCell);
            }
        }
        newTable.appendChild(dataRow);
         
    }

   this.apiExcel.exportExcel(newTable, "Catálogo de Insumos Parcial", "Catálogo de Insumos Parcial");

    
  }

  openInactive() {

    this.inactive.getActiveList("/listainsumos").subscribe((response: any) => {
     console.log(response);
      const dialogInactive = this.dialog.open(InactivedialogComponent, {
        width: '250px',
        data: {
          title: "catalogoinsumos",
          list: response
        }
      });

      dialogInactive.afterClosed().subscribe(result => {
        window.location.reload();
         
       })
   });

   
   
    
      
}
  

    openActive() {
   
      this.inactive.getUnactiveList("/listainactivainsumos").subscribe((response: any) => {
        console.log(response);
         const dialogInactive = this.dialog.open(ActivedialogComponent, {
           width: '250px',
           data: {
             title: "catalogoinsumos",
             list: response
           }
         });
   
         dialogInactive.afterClosed().subscribe(result => {
           window.location.reload();
            
          })
      });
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
