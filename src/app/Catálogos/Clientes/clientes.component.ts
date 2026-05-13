import { Component, OnInit, Inject } from '@angular/core';
import { ApiClienteService } from 'src/app/services/api-cliente.service';
import { NewClientDialogComponent} from '../../Catálogos/Clientes/newclientdialog/newclientdialog.component';
import {MAT_DIALOG_DATA, MatDialog} from '@angular/material/dialog';
import { DeleteClientDialogComponent } from '../../Catálogos/Clientes/deleteclientdialog/deleteclientdialog.component';
import { LimiteCreditoDialog } from '../../Catálogos/Clientes/limitecreditodialog/limitecreditodialog.component';
import { HttpHeaders } from '@angular/common/http';
import { ExportexcelService } from 'src/app/services/exportexcel.service';
import { SaldototalService } from 'src/app/services/saldototal.service';
import { SaldototaldialogComponent } from 'src/app/saldototaldialog/saldototaldialog.component';
import { InhabilitarService } from 'src/app/services/inhabilitar.service';
import { ApiListaClienteService } from 'src/app/services/api-lista-cliente.service';
import { HabilitarService } from 'src/app/services/habilitar.service';
import { InactivedialogComponent } from 'src/app/inactivedialog/inactivedialog.component';
import { ActivedialogComponent } from 'src/app/activedialog/activedialog.component';
import { ModifyClienteDialogComponent } from './modify-cliente-dialog/modify-cliente-dialog.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';



@Component({
    selector: 'app-clientes',
    templateUrl: './clientes.component.html',
    styleUrls: ['./clientes.component.scss'],
    standalone: false
})
export class ClientesComponent implements OnInit {

  public list!:any[]
  public columnas: any[] = ['codigo','nombre','direccion','telefono','limiteDeCredito','saldoActual','totalCredito','totalCobranza','saldoInicial','estado']

  public saldoTotal!: number;
  isLoading!:boolean;
  lista: any;


  filteredList: any[] = [];
  searchText = '';
  searchControl = new FormControl();

  constructor(
    private apiCliente : ApiClienteService,
    public dialog: MatDialog,
    private apiExcel: ExportexcelService,
    public saldo: SaldototalService,
    public inactive : InhabilitarService,
    public active : HabilitarService,
    private apiListaCliente: ApiListaClienteService,
  
    
  ) {

    apiCliente.getClientes().subscribe(response => {
      this.list = response.data;
      this.filteredList = this.list;
    })
    
   }

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getClientes();
      this.isLoading = false;
      this.setUpFilter();
    }, 500);
   
    
  }

  ngOnChanges() {
    this.filteredList = this.list.filter(
      cliente => 
                 cliente.codigo.includes(this.searchText) 
                
      // Agrega todas las propiedades que quieras buscar
    );
  }

  

  getClientes() {
    this.apiCliente.getClientes().subscribe(response => {
      this.list = response.data;
      this.filteredList = this.list;
      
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
    const dialogNewClient = this.dialog.open(NewClientDialogComponent, {
      width: '300px'
    });
    dialogNewClient.afterClosed().subscribe(result => {
      this.getClientes();
      
    })
  }

  total() {
    var sum = 0;

    for (let element in this.list) {
      
      sum += this.list[element].saldoActual;
   //   this.saldo.saldoTotal = sum;
      
    }

    const dialogSaldo = this.dialog.open(SaldototaldialogComponent, {

      width: '300',
      data: {
        saldo: sum
    }
  });
    dialogSaldo.afterClosed().subscribe(res => {
      this.getClientes();
    })
    

  }

  openDelete() {
    const dialogDeleteClient = this.dialog.open(DeleteClientDialogComponent, {
      width: '300px'
    });
    dialogDeleteClient.afterClosed().subscribe(res => {
      this.getClientes();
    })
  }
   
  openEdit() {

    const dialogDeleteClient = this.dialog.open(ModifyClienteDialogComponent, {
      width: '300px'
    });
    dialogDeleteClient.afterClosed().subscribe(res => {
      this.getClientes();
    })

  }

  openModify() {
    const dialogModifyClient = this.dialog.open(LimiteCreditoDialog,{
      width: '300'
    });
    dialogModifyClient.afterClosed().subscribe(res =>{
      this.getClientes();
    })
  }

  exportTotalExcel() {


    let element: HTMLElement | null = document.getElementById('excel-table');
    this.apiExcel.exportExcel(element,"Catálogo de Clientes","Catálogo de Clientes");
  }

  exportPartialExcel() {

    let element: HTMLElement | null = document.getElementById('excel-table');
    let table = element as HTMLTableElement;
    let selectedColumns = ['CÓDIGO', 'SALDO ACTUAL'];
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

  this.apiExcel.exportExcel(newTable, "Catálogo de Clientes Parcial", "Catálogo de Clientes Parcial");

    
  }

  


  openInactive() {

    this.isLoading = true;
    
    this.inactive.getActiveList("/listaclientes").subscribe((response: any) => {
     
      const dialogInactive = this.dialog.open(InactivedialogComponent, {
        width: '250px',
        data: {
          title: "catalogoclientes",
          list: response
        }
      });

      this.isLoading = false;
      dialogInactive.afterClosed().subscribe(result => {
        window.location.reload();
         
       })
   });

   
   
    
      
}
  

    openActive() {

      this.isLoading = true;
   
      this.inactive.getUnactiveList("/listainactivoclientes").subscribe((response: any) => {
        console.log(response);
         const dialogInactive = this.dialog.open(ActivedialogComponent, {
           width: '250px',
           data: {
             title: "catalogoclientes",
             list: response
           }
         });

         this.isLoading = false;
   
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
