import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { LocalStorageService } from '../localstorage/localstorageservice';
import { PrintCobranza } from '../models/printcobranza';
import { DeletecreditoComponent } from '../Módulos/Clientes/Crédito/deletecredito/deletecredito.component';
import { SearchcreditoComponent } from '../Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { ApiClienteService } from '../services/api-cliente.service';
import { ApiCobranzaService } from '../services/api-cobranza.service';
import { ApiPagoPrestamosService } from '../services/api-pago-prestamos.service';
import { ApiPagoProveedoresService } from '../services/api-pago-proveedores.service';
import { ApiPrestamosService } from '../services/api-prestamos.service';
import { ApiPrestatariosService } from '../services/api-prestatarios.service';
import { ApiProveedoresService } from '../services/api-proveedores.service';
import { TipoNotaService } from '../services/tipo-nota.service';
import { ApiPrestamoDineroService } from '../services/api-prestamo-dinero.service';
import { ApiAbonoDineroService } from '../services/api-abono-dinero.service';
import { DataserviceService } from '../services/dataservice.service';
import { ApiProductorService } from '../services/api-productor.service';

@Component({
    selector: 'app-searchcobranza',
    templateUrl: './searchcobranza.component.html',
    styleUrls: ['./searchcobranza.component.scss'],
    standalone: false
})
export class SearchcobranzaComponent implements OnInit {

  constructor(
    private tipoNota: TipoNotaService,
    private dialogSearch: MatDialog,
    private apiMovimientosCobranza: ApiCobranzaService,
    private apiMovimientosPagoPrestamos: ApiPagoPrestamosService,
    private apiPagoProveedores: ApiPagoProveedoresService,
    private apiPrestamos: ApiPrestamosService,
    private _route: Router,
    private snackBar: MatSnackBar,
    private apiClientes: ApiClienteService,
    private apiPrestatarios: ApiPrestatariosService,
    private apiProveedores: ApiProveedoresService,
    private storeData: LocalStorageService,
    private apiProductor: ApiProductorService,
    private dataSearch: DataserviceService,
    private apiPrestamoDinero: ApiPrestamoDineroService,
    private apiAbonoDinero: ApiAbonoDineroService
  ) { }


  folio!: number;
  data!:any;
  fecha!:any;
  formaPago!: any;
  banco!:any;
  montoAbono!: any;
  conceptoDiverso!: any;
  codigo!:any;
  namePerson!: any;
  saldoActual!: any;
  cliente!: any;
  proveedor!: any;
  prestatario!: any
  nombreCliente!: string;
  person!: string;
  estado!: string;
  isLoading!: boolean;
  nombre!: string;
  saldo: number = 0;
  nota!: any;
  modulo!: string;
  responsable = localStorage.getItem('usuario')!;

  ngOnInit(): void {

    this.nota = this.dataSearch.dato;
    this.folio = this.nota.folio;
    this.modulo = this.nota.title;
    this.person = this.nota.person;

    this.arrangeData(this.nota.datos);

    }
  

  volver() {
    switch(this.nota.title) {
      case "COBRANZA": {
        this._route.navigate(['/cobranza'])
        break;
      }
      case "PAGO DE PRÉSTAMOS": {
        this._route.navigate(['/pagoprestamos'])
        break;
      }
      case "PAGO A PROVEEDOR": {
        this._route.navigate(['/pagoproveedor'])
        break;
      }
      case "PRÉSTAMOS": {
        this._route.navigate(['/prestamos'])
        break;
      }
      case "PRÉSTAMO MONETARIO": {
        this._route.navigate(['/prestamodinero'])
        break;
      }
      case "ABONO MONETARIO": {
        this._route.navigate(['/abonodinero'])
        break;
      }

    } 
    
  }

 


    arrangeData(info: any) {

      for (let item of info) {
        this.folio = item.folio;
        this.fecha = item.fecha;
        this.formaPago = item.formaDePago;
        this.banco = item.banco;
        this.montoAbono = item.importe;
        this.estado = item.estado;
        

        if (this.nota.title === "COBRANZA") {
          this.codigo = item.cliente;
        }

        else if (this.nota.title === "PAGO DE PRÉSTAMOS" || this.nota === "PRÉSTAMOS") {
          this.codigo = item.prestatario;
        }

        else if (this.nota.title === "PAGO A PROVEEDOR") {
          this.codigo = item.proveedor;
        }

        else if (this.nota.title === "ABONO MONETARIO") {
          this.codigo = item.cliente;
        }

        else if (this.nota.title === "PRÉSTAMO MONETARIO") {
          this.codigo = item.prestatario;
        }
        
        this.conceptoDiverso = item.conceptoDiverso;
      }

      

      this.findData(this.codigo);

    }

    findData(person: string) {

     
      switch(this.nota.title) {
        case "COBRANZA": {
          this.apiClientes.getClientes().subscribe((desc: any)=> {
            this.namePerson = desc.data;
            console.log(this.namePerson);
            this.getData(this.namePerson, person);
            })
          
          break;
        }
        case "PAGO DE PRÉSTAMOS": {
          this.apiPrestatarios.getPrestatarios().subscribe((desc: any)=> {
            this.namePerson = desc.data;
            this.getData(this.namePerson, person);
            })
          
          break;
        }
        case "PAGO A PROVEEDOR": {
          this.apiProveedores.getProveedores().subscribe((desc: any)=> {
            this.namePerson = desc.data;
            this.getData(this.namePerson, person);
            })
          break;
        }
        case "PRÉSTAMOS": {
          this.apiPrestatarios.getPrestatarios().subscribe((desc: any)=> {
            this.namePerson = desc.data;
            this.getData(this.namePerson, person);
            })
          break;
        }

        case "PRÉSTAMO MONETARIO": {
          this.apiProductor.getProductores().subscribe((desc: any)=> {
            this.namePerson = desc.data;
            
            this.getData(this.namePerson, person);
            })
          break;
        }

        case "ABONO MONETARIO": {
          this.apiProductor.getProductores().subscribe((desc: any)=> {
            this.namePerson = desc.data;
            this.getData(this.namePerson, person);
            
            })
          break;
        }
  
      } 

      
    }

    getData(namePerson: any, person: any) {
      
      for (let data of namePerson) {
        if (data.codigo === person) {
          
          this.nombre = data.nombre;
          this.saldo = data.saldoActual;
          
        }
      }       
    }

    openDeleteDialog() {
      const dialogDeleteCredito = this.dialogSearch.open(DeletecreditoComponent, {
        width: '300',
      });
      dialogDeleteCredito.afterClosed().subscribe(result => {
        
        if (result === 1) {
          this.deleteFolio();
        }
        else if (result === 0) {
          window.alert("Ocurrió un error, contacta a soporte")
        }
      })
    }

    
    deleteFolio() {

      this.isLoading = true;
      setTimeout(() => {
        switch(this.nota.title) {
          case "COBRANZA": {
            this.apiMovimientosCobranza.modifyCobranza(this.nota.folio, this.responsable).subscribe((desc: any)=> {
              this.confirmDelete(desc.exito);
              this.isLoading = false;
              this.volver();
              })
            
            break;
          }
          case "PAGO DE PRÉSTAMOS": {
            this.apiMovimientosPagoPrestamos.modifyPagoPrestamos(this.nota.folio, this.responsable).subscribe((desc: any)=> {
              this.confirmDelete(desc.exito);
              this.isLoading = false;
              this.volver();
              })
            
            break;
          }
          case "PAGO A PROVEEDOR": {
            this.apiPagoProveedores.modifyPagoProveedores(this.nota.folio, this.responsable).subscribe((desc: any)=> {
              this.confirmDelete(desc.exito);
              this.isLoading = false;
              this.volver();
              })
            break;
          }
          case "PRÉSTAMOS": {
            this.apiPrestamos.modifyPrestamos(this.nota.folio, this.responsable).subscribe((desc: any)=> {
              this.confirmDelete(desc.exito);
              this.isLoading = false;
              this.volver();
              })
            break;
          }
  
          case "PRÉSTAMO MONETARIO": {
            this.apiPrestamoDinero.modifyCredito(this.nota.folio, this.responsable).subscribe((desc: any)=> {
              this.confirmDelete(desc.exito);
              this.isLoading = false;
              this.volver();
              })
            break;
          }
  
          case "ABONO MONETARIO": {
            this.apiAbonoDinero.modifyCobranza(this.nota.folio, this.responsable).subscribe((desc: any)=> {
              this.confirmDelete(desc.exito);
              this.isLoading = false;
              this.volver();
              })
            break;
          }
    
        } 


      }, 500);
      

    }

    confirmDelete(exito: number) {

      if (exito === 1) {
        window.alert("Nota eliminada")
      }
      else if (exito === 0) {
        window.alert("Ocurrió un error, contacta a soporte")
      }
    }

    print() {

      let dateString = this.fecha;
        let dateArr = dateString.split("/");
        let date = new Date();
        date.setFullYear(parseInt(dateArr[2]), parseInt(dateArr[1])-1, parseInt(dateArr[0]));
        
        const printCobranza: PrintCobranza = {
          Folio: this.folio,
          Fecha: date.getTime(),
          recibi: this.codigo,
          cantidad: this.montoAbono,
          concepto: this.conceptoDiverso,
          formaPago: this.formaPago,
          recibio: this.banco,
          abono: this.montoAbono,
          saldoActual: this.saldo
        }
    

      if (this.modulo === "COBRANZA" ) {
        
        this.storeData.saveData('cobranza',printCobranza);
        this._route.navigate(['/imprimircobranza']);
      }
      else if (this.modulo === "PAGO DE PRÉSTAMOS") {
        
        this.storeData.saveData('prestamo',printCobranza);
        this._route.navigate(['/imprimirprestamo']);

      }
      else if (this.modulo === "PRÉSTAMOS") {
        this.storeData.saveData('prestamo',printCobranza);
        this._route.navigate(['/imprimirprestamo']);
      }
      else {
        window.alert("Función deshabilitada")
      }
      }


  
      

}
