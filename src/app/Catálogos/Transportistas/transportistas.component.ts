import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiTransportistasService } from 'src/app/services/api-transportistas.service';
import { DeleteTransportistaDialogComponent } from './deletetransportistadialog/deletetransportistadialog.component';
import { NewTransportistaDialogComponent } from './newtransportistadialog/newtransportistadialog.component';
import { ExportexcelService } from 'src/app/services/exportexcel.service';
import { SaldototalService } from 'src/app/services/saldototal.service';
import { SaldototaldialogComponent } from 'src/app/saldototaldialog/saldototaldialog.component';
import { ActivedialogComponent } from 'src/app/activedialog/activedialog.component';
import { InactivedialogComponent } from 'src/app/inactivedialog/inactivedialog.component';
import { InhabilitarService } from 'src/app/services/inhabilitar.service';
import { ModifyTransporteComponent } from './modify-transporte/modify-transporte.component';

@Component({
    selector: 'app-transportistas',
    templateUrl: './transportistas.component.html',
    styleUrls: ['./transportistas.component.scss'],
    standalone: false
})
export class TransportistasComponent implements OnInit {

  public list!:any[]
  public columnas: any[] = ['codigo','nombre','direccion','telefono','saldoTotal','registroTransporte','pagoTransporte','saldoInicial','estado']
  isLoading!: boolean;


  constructor(
    private apiTransportistas :ApiTransportistasService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService,
    public saldo: SaldototalService,
    public inactive : InhabilitarService,
  ) {

    
   }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getTransportistas();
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
      this.getTransportistas();
    })
    

  }

  getTransportistas() {
    this.apiTransportistas.getTransportistas().subscribe(response => {
      this.list = response.data;
    })
  }

  openAdd() {
    const dialogNewTransportista = this.dialog.open(NewTransportistaDialogComponent, {
      width: '300'
    });
    dialogNewTransportista.afterClosed().subscribe(result => {
      this.getTransportistas();
      
    })
  }

  openDelete() {
    const dialogDeleteTransportista = this.dialog.open(DeleteTransportistaDialogComponent, {
      width: '300'
    });
    dialogDeleteTransportista.afterClosed().subscribe(res => {
      this.getTransportistas();
    })
  }

  openEdit() {
    const dialogDeleteTransportista = this.dialog.open(ModifyTransporteComponent, {
      width: '300'
    });
    dialogDeleteTransportista.afterClosed().subscribe(res => {
      this.getTransportistas();
    })
  }

  exportTotalExcel() {


    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Catálogo de Transportistas","Catálogo de Transportistas");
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

   this.apiExcel.exportExcel(newTable, "Catálogo de Transporte Parcial", "Catálogo de Transporte Parcial");

    
  }

  openInactive() {

    this.inactive.getActiveList("/listatransportistas").subscribe((response: any) => {
     console.log(response);
      const dialogInactive = this.dialog.open(InactivedialogComponent, {
        width: '250px',
        data: {
          title: "catalogotransportistas",
          list: response
        }
      });

      dialogInactive.afterClosed().subscribe(result => {
        window.location.reload();
         
       })
   });

   
   
    
      
}
  

    openActive() {
   
      this.inactive.getUnactiveList("/listainactivotransportistas").subscribe((response: any) => {
        console.log(response);
         const dialogInactive = this.dialog.open(ActivedialogComponent, {
           width: '250px',
           data: {
             title: "catalogotransportistas",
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
