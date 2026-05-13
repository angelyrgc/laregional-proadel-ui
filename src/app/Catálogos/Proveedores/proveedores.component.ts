import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiProveedoresService } from 'src/app/services/api-proveedores.service';
import { DeleteProveedorDialogComponent } from './deleteprovdialog/deleteproveedordialog.component';
import { NewProveedorDialogComponent } from './newprovdialog/newproveedordialog.component';
import { ExportexcelService } from 'src/app/services/exportexcel.service';
import { SaldototalService } from 'src/app/services/saldototal.service';
import { SaldototaldialogComponent } from 'src/app/saldototaldialog/saldototaldialog.component';
import { ActivedialogComponent } from 'src/app/activedialog/activedialog.component';
import { InactivedialogComponent } from 'src/app/inactivedialog/inactivedialog.component';
import { InhabilitarService } from 'src/app/services/inhabilitar.service';
import { ModifyProveedorComponent } from './modify-proveedor/modify-proveedor.component';

@Component({
    selector: 'app-proveedor',
    templateUrl: './proveedores.component.html',
    styleUrls: ['./proveedores.component.scss'],
    standalone: false
})
export class ProveedorComponent implements OnInit {

  public list!:any[]
  public columnas: any[] = ['codigo','nombre','direccion','ciudad','telefono','saldoTotal','importe','abono','saldoInicial','estado']
  isLoading!: boolean;

  constructor(
    private apiProveedor : ApiProveedoresService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService,
    public saldo: SaldototalService,
    public inactive : InhabilitarService,
  ) {

    
   }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getProveedores();
      this.isLoading = false;
    }, 500);
  }

  total() {
    var sum = 0;

    for (let element in this.list) {
      
      sum += this.list[element].saldoActual;
      this.saldo.saldoTotal = sum;
    }

    const dialogSaldo = this.dialog.open(SaldototaldialogComponent, {
      width: '300',
      data: {
        saldo: sum
    }
    });
    dialogSaldo.afterClosed().subscribe(res => {
      this.getProveedores();
    })
    

  }


  getProveedores() {
    this.apiProveedor.getProveedores().subscribe(response => {
      this.list = response.data;

    })
  }

   openAdd() {
    const dialogNewClient = this.dialog.open(NewProveedorDialogComponent, {
      width: '300'
    });
    dialogNewClient.afterClosed().subscribe(result => {
      this.getProveedores();
      
    })
  }

  openEdit() {
    const dialogDeleteClient = this.dialog.open(ModifyProveedorComponent, {
      width: '300'
    });
    dialogDeleteClient.afterClosed().subscribe(res => {
      this.getProveedores();
    })
  }

  openDelete() {
    const dialogDeleteClient = this.dialog.open(DeleteProveedorDialogComponent, {
      width: '300'
    });
    dialogDeleteClient.afterClosed().subscribe(res => {
      this.getProveedores();
    })
  }

  exportTotalExcel() {


    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Catálogo de Proveedores","Catálogo de Proveedores");
  }

  exportPartialExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    let table = element as HTMLTableElement;
    let selectedColumns = [' CÓDIGO ', ' SALDO ACTUAL '];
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

   this.apiExcel.exportExcel(newTable, "Catálogo de Proveedores Parcial", "Catálogo de Proveedores Parcial");

    
  }

  openInactive() {

    this.inactive.getActiveList("/listaproveedores").subscribe((response: any) => {
     console.log(response);
      const dialogInactive = this.dialog.open(InactivedialogComponent, {
        width: '250px',
        data: {
          title: "catalogoproveedores",
          list: response
        }
      });

      dialogInactive.afterClosed().subscribe(result => {
        window.location.reload();
         
       })
   });

   
   
    
      
}
  

    openActive() {
   
      this.inactive.getUnactiveList("/listainactivoproveedores").subscribe((response: any) => {
        console.log(response);
         const dialogInactive = this.dialog.open(ActivedialogComponent, {
           width: '250px',
           data: {
             title: "catalogoproveedores",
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
