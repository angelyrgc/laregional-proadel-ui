import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivedialogComponent } from 'src/app/activedialog/activedialog.component';
import { InactivedialogComponent } from 'src/app/inactivedialog/inactivedialog.component';
import { SaldototaldialogComponent } from 'src/app/saldototaldialog/saldototaldialog.component';
import { ApiProductosService } from 'src/app/services/api-productos.service';
import { ExportexcelService } from 'src/app/services/exportexcel.service';
import { InhabilitarService } from 'src/app/services/inhabilitar.service';
import { SaldototalService } from 'src/app/services/saldototal.service';
import { DeleteProductoDialogComponent } from './deleteproductodialog/deleteproductodialog.component';
import { ModifyManiobrasDialog } from './modifymaniobrasdialog/modifymaniobrasdialog.component';
import { NewProductoDialog } from './newproductodialog/newproductodialog.component';
import { PrecioProductoDialog } from './precioproductodialog/precioproductodialog.component';
import { ModifyProductoComponent } from './modify-producto/modify-producto.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';

@Component({
    selector: 'app-productos',
    templateUrl: './productos.component.html',
    styleUrls: ['./productos.component.scss'],
    standalone: false
})
export class ProductosComponent implements OnInit {

  filteredList: any[] = [];
  public list!:any[]
  public listaproducto!: any[]
isLoading!: boolean;
public columnasproducto: string[] = ['codigo','descripcion','unidad','precio','precioCarga', 'precioDescarga', 'precioCargaDescarga','existencias','entradas','salidas','inventarioInicial','estado']
searchControl = new FormControl();


  constructor(
    private apiProducto : ApiProductosService,
    private dialog: MatDialog,
    private apiExcel: ExportexcelService,
    public saldo: SaldototalService,
    public inactive : InhabilitarService,

  ) { 
    apiProducto.getProducto().subscribe(response => {
      this.list = response.data;
      this.filteredList = this.list;
    })


  }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getProductos();
      this.isLoading = false;
      this.setUpFilter();
    }, 500);
  }

  getProductos() {
    this.apiProducto.getProducto().subscribe(response => {
      this.listaproducto = response.data;
    }
      )
  }

  total() {
    var sum = 0;

    for (let element in this.listaproducto) {
      
      sum += this.listaproducto[element].existencias;
      this.saldo.saldoTotal = sum;
    }

    const dialogSaldo = this.dialog.open(SaldototaldialogComponent, {
      width: ' 300px',
      data: {
        saldo: sum
    }
    });
    dialogSaldo.afterClosed().subscribe(res => {
      this.getProductos();
    })
    

  }


  setUpFilter(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      map((value: string) => value.toUpperCase())
    ).subscribe(searchText => {
      this.filteredList = this.list.filter(
        cliente => 
                   cliente.codigo.includes(searchText) 
      );
    });
  }



  openAdd() {
    const dialogNewProducto = this.dialog.open(NewProductoDialog, {
      width: ' 300px'
    });
    dialogNewProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openDelete() {
    const dialogDeleteProducto = this.dialog.open(DeleteProductoDialogComponent, {
      width: ' 300px'
    });
    dialogDeleteProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openEdit() {
    const dialogDeleteProducto = this.dialog.open(ModifyProductoComponent, {
      width: ' 300px'
    });
    dialogDeleteProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openModifyR() {
    const dialogPrecioProducto = this.dialog.open(PrecioProductoDialog, {
      width: ' 300px'
    });
    dialogPrecioProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openModifyP() {
    const dialogPrecioProducto = this.dialog.open(PrecioProductoDialog, {
      width: ' 300px'
    });
    dialogPrecioProducto.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }

  openModifyM() {
    const dialogModifyManiobra = this.dialog.open(ModifyManiobrasDialog, {
      width: ' 300px'
    });
    dialogModifyManiobra.afterClosed().subscribe(result => {
      this.getProductos();
      
    })
  }


  exportTotalExcel() {


    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Catálogo de Productos","Catálogo de Productos");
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

   this.apiExcel.exportExcel(newTable, "Catálogo de Productos Parcial", "Catálogo de Productos Parcial");

    
  }

  openInactive() {

    this.inactive.getActiveList("/listaproductos").subscribe((response: any) => {
     console.log(response);
      const dialogInactive = this.dialog.open(InactivedialogComponent, {
        width: '250px',
        data: {
          title: "catalogoproductos",
          list: response
        }
      });

      dialogInactive.afterClosed().subscribe(result => {
        window.location.reload();
         
       })
   });

   
   
    
      
}
  

    openActive() {
   
      this.inactive.getUnactiveList("/listainactivoproductos").subscribe((response: any) => {
        console.log(response);
         const dialogInactive = this.dialog.open(ActivedialogComponent, {
           width: '250px',
           data: {
             title: "catalogoproductos",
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




