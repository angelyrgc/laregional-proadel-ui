import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SearchcreditoComponent } from 'src/app/Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { LocalStorageService } from 'src/app/localstorage/localstorageservice';
import { PagoPrestamos } from 'src/app/models/pagoprestamos';
import { PrintCobranza } from 'src/app/models/printcobranza';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiListaClienteService } from 'src/app/services/api-lista-cliente.service';
import { ApiPagoPrestamosService } from 'src/app/services/api-pago-prestamos.service';
import { ApiPrestatariosService } from 'src/app/services/api-prestatarios.service';
import { DataserviceService } from 'src/app/services/dataservice.service';
import { TipoNotaService } from 'src/app/services/tipo-nota.service';

@Component({
    selector: 'app-pagoprestamos',
    templateUrl: './pagoprestamos.component.html',
    styleUrls: ['./pagoprestamos.component.scss'],
    standalone: false
})
export class PagoprestamosComponent implements OnInit {

  prestatarios!: any;
  bancos!: any;
  prestatario!: any;
  banco!: any;
  nombrePrestatario!: any;
  nombreBanco!: any;
  montoAbono!: number;
  folio!: number;
  today!: any;
  formaPago!: any;
  conceptoDiverso: string = '';
  isLoading!: boolean;
  data!: any;
  fechaMaxima!: any;
  
  constructor(
    private apiServices: ApiGeneralDataService,
    private apiPagoPrestamos: ApiPagoPrestamosService,
    private snackBar: MatSnackBar,
    private tipoNota: TipoNotaService,
    private _route: Router,
    private storeData: LocalStorageService,
    private searchData: DataserviceService,
    private dialog: MatDialog

  ) { 
    const date = new Date();
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    this.today = `${year}-${month}-${day}`;
    this.fechaMaxima = `${year}-${month}-${day}`;
  }

  responsable = localStorage.getItem('usuario')!;

  ngOnInit(): void {
   
    this.isLoading = true;
    setTimeout(() => {
      this.nombrePrestatario = ['']
      this.nombreBanco = ['']
      this.getClientes();
      this.getBancos();
      this.getFolios();
      this.isLoading = false;
    }, 500);

  }

  reload() {
    window.location.reload();
    this.getFolios()
  }

  getFolios() {
    this.isLoading = true;
    setTimeout(() => {
      this.apiServices.getFolio('/PAGOPRESTAMOS').subscribe((data:any)=> {
        this.folio = data + 1;
      })
      this.isLoading = false;
    }, 500);
    
  }

  getBancos() {
    this.apiServices.getListaBancos().subscribe((data: any)=> {
      this.bancos = data;
  })
  }

  getClientes() {
    this.apiServices.getListaPrestatarios().subscribe((data: any)=> {
      this.prestatarios = data;
  })
  }

  onSelectedCliente(id: any) {
    
    this.apiServices.getListaPrestatarios().subscribe((desc: any)=> {
      console.log(this.prestatario);
      if (Number(this.prestatario) === 0) {
        this.nombrePrestatario = ''
      }
      else {
        this.nombrePrestatario = desc.filter((codigo: any) => codigo.id === Number(this.prestatario));
      }
      
    })
  }

  onSelectedBanco(id: any) {
    
    this.apiServices.getListaBancos().subscribe((desc: any)=> {
      
      if (Number(this.banco) === 0) {
        this.nombreBanco = ''
      }
      else {
        this.nombreBanco = desc.filter((codigo: any) => codigo.id === Number(this.banco));
        
      }
    })

  }

  formatAmount(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input) {
      let value = input.value.replace(/\D/g, '');
      value = (Number(value) / 100).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });

      // Agregar los dos ceros si no hay decimales
   
      input.value = value;

      const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ""));
      this.montoAbono = numericValue;
    }
  }


  lastFolio() {

    this.isLoading = true;
    setTimeout(() => {
      this.apiServices.getFolio("/PAGOPRESTAMOS").subscribe((a:any) => {
        var lastFolio = a;
        this.validateCobranza(lastFolio)
      })
      this.isLoading = false;
    }, 500);

    
  }

  validateCobranza(lastFolio: any) {

    if (this.folio === lastFolio) {
      window.alert("Este folio ya existe")
    }

    else if (this.formaPago === 0 || this.formaPago === undefined || this.formaPago === '0') {
      window.alert("Selecciona una forma de pago")
    }
    else if (this.banco === 0 || this.banco === undefined || this.banco === '' || this.banco === null) {
      window.alert("Selecciona un banco")
    }

    else if (this.montoAbono === 0 || this.montoAbono === undefined || this.banco === '' || this.montoAbono === null) {
      window.alert("Ingresa el monto de abono")
    }
    else if (this.prestatario === 0 || this.prestatario === undefined || this.prestatario === '' || this.prestatario === null) {
      window.alert("Selecciona un cliente")
    }
    else {
      this.createCobranza();
    }
    

  }

  createCobranza() {

    var b, c
    var bank, client
    for (let b of this.nombreBanco) {
      bank = b.codigo;
    }

    for (let c of this.nombrePrestatario) {
      client = c.codigo;
    }


    const newPagoPrestamo : PagoPrestamos = {
      TipoDoc: "PAGO DE PRÉSTAMO",
      Fecha: this.today.toString(),
      Folio: this.folio,
      Prestatario: client,
      Importe: this.montoAbono,
      Banco: bank,
      FormaDePago: this.formaPago,
      ConceptoDiverso: this.conceptoDiverso,
      Estado: "ACTIVA",
      Responsable: this.responsable,
    }
    
    this.savePagoPrestamo(newPagoPrestamo);


  }

  savePagoPrestamo(newPagoPrestamo: PagoPrestamos) {
    this.apiPagoPrestamos.addPagoPrestamos(newPagoPrestamo).subscribe((response)=>{
      if(response.exito === 1) {
        window.alert("Nota registrada")
      }
    else if (response.exito === 0) {
        window.alert("Ocurrió un error, contacta soporte")}
    })
  }

  searchOpen() {

    const newSearch = this.dialog.open(SearchcreditoComponent, {
      width: '300'
    });
  
    newSearch.afterClosed().subscribe(result => {
      var folio = result;
      if (result === "null") {
        window.alert("Ingresa un folio válido")
      }
      else {
  
  
      this.apiPagoPrestamos.findPagoPrestamos().subscribe((desc: any)=> {
        this.data = desc.filter((x: any)=> x.folio === Number(folio));
        if (this.data.length === 0 && folio != undefined) {
          window.alert("Este folio no existe");
          this.isLoading = false;
        }
        else {
  
          this.searchData.dato = {
            title: 'PAGO DE PRÉSTAMOS',
            datos: this.data,
            folio: result,
            person: 'PRESTATARIO',
    
          }  

          this._route.navigate(['/buscarnotacobranza']);
      
     this.isLoading = false;
    }
    })
  }
  })
  
  }
  canExit() {
    if (this.prestatario || this.banco || this.montoAbono || this.formaPago || this.conceptoDiverso) {
      return confirm("La información de la página se perderá, asegurate de guardar la información antes de salir");
    }else {
      return true;
    }
  }

  print() {

    var saldo, client, bank,saldoFinal
    for (let c of this.nombrePrestatario) {
      saldo = c.saldoActual;
      client = c.codigo;
    }

    for (let b of this.nombreBanco) {
      bank = b.codigo;
    }


    if (bank === '' || bank === undefined) {
      saldoFinal = saldo;
    }
    else {
      saldoFinal = saldo - this.montoAbono;
    }

    const printCobranza: PrintCobranza = {
      Folio: this.folio,
      Fecha: this.today,
      recibi: client,
      cantidad: this.montoAbono,
      concepto: this.conceptoDiverso,
      formaPago: this.formaPago,
      recibio: bank,
      abono: this.montoAbono,
      saldoActual: saldoFinal
    }

    this.storeData.saveData('prestamo',printCobranza);


    this._route.navigate(['/imprimirprestamo']);

  }



}
