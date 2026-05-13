import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiBancosService } from 'src/app/services/api-bancos.service';
import { DeleteBancoDialogComponent } from './deletebancodialog/deletebancodialog.component';
import { NewBancoDialogComponent } from './newbancodialog/newbancodialog.component';
import { ExportexcelService } from 'src/app/services/exportexcel.service';
import { SaldototalService } from 'src/app/services/saldototal.service';
import { SaldototaldialogComponent } from 'src/app/saldototaldialog/saldototaldialog.component';
import { ActivedialogComponent } from 'src/app/activedialog/activedialog.component';
import { InactivedialogComponent } from 'src/app/inactivedialog/inactivedialog.component';
import { InhabilitarService } from 'src/app/services/inhabilitar.service';
import { AppComponent } from 'src/app/app.component';
import { ModifyBancoComponent } from './modify-banco/modify-banco.component';


@Component({
    selector: 'app-bancos',
    templateUrl: './bancos.component.html',
    styleUrls: ['./bancos.component.scss'],
    standalone: false
})
export class BancosComponent implements OnInit {

  public list!:any[]
  public columnas: any[] = ['codigo','cuentaBancaria','saldoActual','depositos','retiros','saldoInicial','estado']
  isLoading!: boolean;


  constructor(
    private apiBanco : ApiBancosService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService,
    public saldo: SaldototalService,
    public inactive : InhabilitarService,
    
    
  ) {

    
   }

   public saldoTotal!: number;

  ngOnInit(): void {
    this.isLoading = true;

    setTimeout(() => {
      this.getBancos();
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
      this.getBancos();
    })
    

  }

  getBancos() {
    
    this.apiBanco.getBancos().subscribe(response => {
      this.list = response.data;
      if (response.exito === 1) {
        this.isLoading = false;
      }
    })
  }

  openAdd() {
    const dialogNewClient = this.dialog.open(NewBancoDialogComponent, {
      width: '300'
    });
    dialogNewClient.afterClosed().subscribe(result => {
      this.getBancos();
      
    })
  }

  openEdit() {
    const dialogNewClient = this.dialog.open(ModifyBancoComponent, {
      width: '300'
    });
    dialogNewClient.afterClosed().subscribe(result => {
      this.getBancos();
      
    })
  }

  openDelete() {
    const dialogDeleteClient = this.dialog.open(DeleteBancoDialogComponent, {
      width: '300'
    });
    dialogDeleteClient.afterClosed().subscribe(res => {
      this.getBancos();
    })
  }

  exportTotalExcel() {


    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Catálogo de Bancos","Catálogo de Bancos");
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

   this.apiExcel.exportExcel(newTable, "Catálogo de Bancos Parcial", "Catálogo de Bancos Parcial");

    
  }

  openInactive() {

    this.inactive.getActiveList("/listabancos").subscribe((response: any) => {
     console.log(response);
      const dialogInactive = this.dialog.open(InactivedialogComponent, {
        width: '250px',
        data: {
          title: "catalogobancos",
          list: response
        }
      });

      dialogInactive.afterClosed().subscribe(result => {
        window.location.reload();
         
       })
   });

   
   
    
      
}
  

    openActive() {
   
      this.inactive.getUnactiveList("/listainactivabancos").subscribe((response: any) => {
        console.log(response);
         const dialogInactive = this.dialog.open(ActivedialogComponent, {
           width: '250px',
           data: {
             title: "catalogobancos",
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
