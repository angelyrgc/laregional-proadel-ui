import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiPrestatariosService } from 'src/app/services/api-prestatarios.service';
import { DeletePrestatarioDialogComponent } from './deleteprestatariodialog/deleteprestatariodialog.component';
import { NewPrestatarioDialogComponent } from './newprestatariodialog/newprestatariodialog.component';
import { ExportexcelService } from 'src/app/services/exportexcel.service';
import { SaldototalService } from 'src/app/services/saldototal.service';
import { SaldototaldialogComponent } from 'src/app/saldototaldialog/saldototaldialog.component';
import { ActivedialogComponent } from 'src/app/activedialog/activedialog.component';
import { InactivedialogComponent } from 'src/app/inactivedialog/inactivedialog.component';
import { InhabilitarService } from 'src/app/services/inhabilitar.service';
import { ModifyPrestatarioComponent } from './modify-prestatario/modify-prestatario.component';

@Component({
    selector: 'app-prestatarios',
    templateUrl: './prestatarios.component.html',
    styleUrls: ['./prestatarios.component.scss'],
    standalone: false
})
export class PrestatariosComponent implements OnInit {

  public list!:any[]
  public columnas: any[] = ['codigo','nombre','direccion','telefono','saldoTotal','importes','abonos','saldoInicial','estado']
  isLoading!: boolean;
  
  constructor(
    private apiPrestatario : ApiPrestatariosService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService,
    public saldo: SaldototalService,
    public inactive : InhabilitarService,
  ) {

    
   }



   

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getPrestatarios();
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
      this.getPrestatarios();
    })
    

  }

  getPrestatarios() {
    this.apiPrestatario.getPrestatarios().subscribe(response => {
      this.list = response.data;
    })
  }

  openAdd() {
    const dialogNewPrestatario = this.dialog.open(NewPrestatarioDialogComponent, {
      width: '300'
    });
    dialogNewPrestatario.afterClosed().subscribe(result => {
      this.getPrestatarios();
      
    })
  }

  openEdit() {
    const dialogNewPrestatario = this.dialog.open(ModifyPrestatarioComponent, {
      width: '300'
    });
    dialogNewPrestatario.afterClosed().subscribe(result => {
      this.getPrestatarios();
      
    })
  }

  openDelete() {
    const dialogDeletePrestatario = this.dialog.open(DeletePrestatarioDialogComponent, {
      width: '300'
    });
    dialogDeletePrestatario.afterClosed().subscribe(res => {
      this.getPrestatarios();
    })
  }

  exportTotalExcel() {


    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Catálogo de Prestatarios","Catálogo de Prestatarios");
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
              console.log();
                let newDataCell = document.createElement('td');
                newDataCell.innerHTML = dataCell.innerHTML;
                dataRow.appendChild(newDataCell);
            }
        }
        newTable.appendChild(dataRow);
         
    }

  this.apiExcel.exportExcel(newTable, "Catálogo de Prest. Parcial", "Catálogo de Prest. Parcial");

    
  }

  openInactive() {

    this.inactive.getActiveList("/listaprestatarios").subscribe((response: any) => {
     console.log(response);
      const dialogInactive = this.dialog.open(InactivedialogComponent, {
        width: '250px',
        data: {
          title: "catalogoprestatarios",
          list: response
        }
      });

      dialogInactive.afterClosed().subscribe(result => {
        window.location.reload();
         
       })
   });

   
   
    
      
}
  

    openActive() {
   
      this.inactive.getUnactiveList("/listainactivoprestatarios").subscribe((response: any) => {
        console.log(response);
         const dialogInactive = this.dialog.open(ActivedialogComponent, {
           width: '250px',
           data: {
             title: "catalogoprestatarios",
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
