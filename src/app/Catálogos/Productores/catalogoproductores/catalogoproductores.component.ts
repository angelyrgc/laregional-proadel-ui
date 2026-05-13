import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { DeleteProductoDialogComponent } from '../../Productos/deleteproductodialog/deleteproductodialog.component';
import { ModifyManiobrasDialog } from '../../Productos/modifymaniobrasdialog/modifymaniobrasdialog.component';
import { NewProductoDialog } from '../../Productos/newproductodialog/newproductodialog.component';
import { PrecioProductoDialog } from '../../Productos/precioproductodialog/precioproductodialog.component';
import { ActivedialogComponent } from '../../../activedialog/activedialog.component';
import { InactivedialogComponent } from '../../../inactivedialog/inactivedialog.component';
import { SaldototaldialogComponent } from '../../../saldototaldialog/saldototaldialog.component';
import { ApiProductosService } from '../../../services/api-productos.service';
import { ExportexcelService } from '../../../services/exportexcel.service';
import { InhabilitarService } from '../../../services/inhabilitar.service';
import { SaldototalService } from '../../../services/saldototal.service';
import { ApiGeneralDataService } from '../../../services/api-general-data.service';
import { NewproductorComponent } from '../newproductor/newproductor.component';
import { ApiProductorService } from '../../../services/api-productor.service';
import { ModifylotedialogComponent } from '../modifylotedialog/modifylotedialog.component';
import { DeleteproductordialogComponent } from '../deleteproductordialog/deleteproductordialog.component';
import { LoadingService } from 'src/app/services/loading.service';
import { ModifyProductoComponent } from '../../Productos/modify-producto/modify-producto.component';
import { ModifyProductorComponent } from '../modify-productor/modify-productor.component';

@Component({
    selector: 'app-catalogoproductores',
    templateUrl: './catalogoproductores.component.html',
    styleUrls: ['./catalogoproductores.component.scss'],
    standalone: false
})
export class CatalogoproductoresComponent {

  public listaproducto!: any[]
  //  public columnasproducto: string[] = ['codigo','descripcion','unidad','precio', 'precioCarga', 'precioDescarga', 'precioCargaDescarga','existencias','entradas','salidas','inventarioInicial','estado']
  
  public columnasproducto: string[] = ['codigo','nombre','lote','contador', 'telefonoContador','correo', 'saldoActual','entradas','salidas','saldoInicial','estado']
  isLoading!: boolean;
  
    constructor(
      private api : ApiProductorService,
      private dialog: MatDialog,
      private apiExcel: ExportexcelService,
      public saldo: SaldototalService,
      public inactive : InhabilitarService,
      public loading: LoadingService,
      
  
    ) { }
  
    ngOnInit(): void {
      
      
      this.getCatalogo();
      
      
    }
  
    getCatalogo() {
      
      
      this.isLoading = true;
      
      setTimeout(() => {

        this.api.getProductores().subscribe((response) => {
          this.listaproducto = response.data;
          
      
        }  )
      
      this.isLoading = false;
    }, 500);

      
      
      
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
        this.getCatalogo();
      })
      
  
    }
  
    openEdit() {
      const dialogNewProductor = this.dialog.open(ModifyProductorComponent, {
        width: '300'
      });
      dialogNewProductor.afterClosed().subscribe(result => {
        this.getCatalogo();
        
      })
    }

    openAdd() {
      const dialogNewProductor = this.dialog.open(NewproductorComponent, {
        width: '300'
      });
      dialogNewProductor.afterClosed().subscribe(result => {
        this.getCatalogo();
        
      })
    }
  
    openDelete() {
      const dialogProductorDelete = this.dialog.open(DeleteproductordialogComponent, {
        width: '300'
      });
      dialogProductorDelete.afterClosed().subscribe(result => {
        this.getCatalogo();
        
      })
    }
  
    openModifyR() {
      const dialogPrecioProducto = this.dialog.open(PrecioProductoDialog, {
        width: '300'
      });
      dialogPrecioProducto.afterClosed().subscribe(result => {
        this.getCatalogo();
        
      })
    }
  
    openModifyP() {
      const dialogLote = this.dialog.open(ModifylotedialogComponent, {
        width: '300'
      });
      dialogLote.afterClosed().subscribe(result => {
        this.getCatalogo();
        
      })
    }
  
    openModifyM() {
      const dialogModifyManiobra = this.dialog.open(ModifyManiobrasDialog, {
        width: '300'
      });
      dialogModifyManiobra.afterClosed().subscribe(result => {
        this.getCatalogo();
        
      })
    }
  
  
    exportTotalExcel() {
  
  
      let element: HTMLElement | null = document.getElementById('excel-table');
      this.apiExcel.exportExcel(element,"Catálogo de Productores","Catálogo de Productores");
    }
  
    exportPartialExcel() {
  
      let element: HTMLElement | null = document.getElementById('excel-table');
      let table = element as HTMLTableElement;
      let selectedColumns = [' CÓDIGO ', ' SALDO ACTUAL '];
      let newTable = document.createElement('table');
  
      let headerRow = document.createElement('tr');
      for (let i = 0; i < table.rows[0].cells.length; i++) {
      let headerCell = table.rows[0].cells[i];
      console.log(headerCell);
     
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
  
     this.apiExcel.exportExcel(newTable, "Catálogo de Productores Parcial", "Catálogo de Productores Parcial");
  
      
    }
  
    openInactive() {

      this.inactive.getActiveList("/listaproductores").subscribe((response: any) => {
       console.log(response);
        const dialogInactive = this.dialog.open(InactivedialogComponent, {
          width: '250px',
          data: {
            title: "catalogoproductores",
            list: response
          }
        });
  
        dialogInactive.afterClosed().subscribe(result => {
          window.location.reload();
           
         })
     });
  
     
     
      
        
  }
    
  
      openActive() {
     
        this.inactive.getUnactiveList("/listainactivaproductores").subscribe((response: any) => {
          console.log(response);
           const dialogInactive = this.dialog.open(ActivedialogComponent, {
             width: '250px',
             data: {
               title: "catalogoproductores",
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
