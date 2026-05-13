import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SearchcreditoComponent } from 'src/app/Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { LocalStorageService } from 'src/app/localstorage/localstorageservice';
import { PrestamoDinero } from 'src/app/models/prestamodinero';
import { PrintCobranza } from 'src/app/models/printcobranza';

import { ApiAbonoDineroService } from 'src/app/services/api-abono-dinero.service';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiInsumosService } from 'src/app/services/api-insumos.service';
import { ApiPrestamoDineroService } from 'src/app/services/api-prestamo-dinero.service';
import { ApiProductorService } from 'src/app/services/api-productor.service';
import { DataserviceService } from 'src/app/services/dataservice.service';
import { TipoNotaService } from 'src/app/services/tipo-nota.service';

@Component({
    selector: 'app-prestamosdinero',
    templateUrl: './prestamosdinero.component.html',
    styleUrls: ['./prestamosdinero.component.scss'],
    standalone: false
})
export class PrestamosdineroComponent {

  
  clientes!: any;
  bancos!: any;
  cliente!: any;
  banco!: any;
  nombreCliente!: any;
  nombreBanco!: any;
  montoAbono!: number;
  folio!: number;
  today!: any;
  formaPago!: any;
  conceptoDiverso: string = '';
  formattedAmount!: string;
  numericAmount!: number;
  data!: any;
  fechaMaxima!: any;
  codigos!: any;


  constructor(
    private apiBancos: ApiGeneralDataService,
    private apiClientes: ApiProductorService,
    private apiPrestamoDinero: ApiPrestamoDineroService,
    private snackBar: MatSnackBar,
    private tipoNota: TipoNotaService,
    private _route: Router,
    private storeData: LocalStorageService  ,
    private searchData: DataserviceService,
    private dialog: MatDialog,
    private apiListaInsumo: ApiGeneralDataService

    
  ) { 
    const date = new Date();
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    this.today = `${year}-${month}-${day}`;
    this.fechaMaxima = `${year}-${month}-${day}`;

    
  }

  

  responsable = localStorage.getItem('usuario')!;
  isLoading!:boolean;

  ngOnInit(): void {
   
    this.isLoading = true;
    setTimeout(() => {
      this.nombreCliente = [''];
      this.nombreBanco = [''];
      this.getClientes();
      this.getBancos();
      this.getFolios();
      this.getListaProducto();

      this.isLoading = false;
    },500)

  }

  

  getListaProducto() { //
    this.apiListaInsumo.getListaInsumos().subscribe((data: any)=> {
      this.codigos = data;
    })
  }

  formatAmount(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input) {
      let value = input.value.replace(/\D/g, '');
      value = (Number(value) / 100).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });

 
      input.value = value;

      const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ""));
     this.montoAbono = numericValue;
    }
  }


  reload() {
    window.location.reload();
    this.getFolios()
  }

  getFolios() {
    this.apiBancos.getFolio('/PRESTAMODINERO').subscribe((data:any)=> {
      this.folio = data + 1;
     
    })
  }
  getBancos() {
    this.apiBancos.getListaBancos().subscribe((data: any)=> {
      this.bancos = data;
  })
  }

  getClientes() {
    this.apiClientes.getListaProductores().subscribe((data: any)=> {
      this.clientes = data;
      console.log(this.clientes);
  })
  }

  onSelectedCliente(id: any) {
    
    this.apiClientes.getListaProductores().subscribe((desc: any)=> {
      console.log(this.cliente);
      if (Number(this.cliente) === 0) {
        this.nombreCliente = ''
      }
      else {
        this.nombreCliente = desc.filter((codigo: any) => codigo.id === Number(this.cliente));
      }
      
    })
  }

  onSelectedBanco(id: any) {


    
    this.apiBancos.getListaBancos().subscribe((desc: any)=> {
     
      if (Number(this.cliente) === 0) {
        this.nombreBanco = ''
      }
      else {
        this.nombreBanco = desc.filter((codigo: any) => codigo.id === Number(this.banco));
        
      }
    })

  }
  

  lastFolio() {

    this.isLoading = true;
    setTimeout(() => {

      this.apiBancos.getFolio("/PRESTAMODINERO").subscribe((a:any) => {
        var lastFolio = a;
        this.validatePrestamoDinero(lastFolio)
        this.isLoading = false;
      })

    },500)

  }

  validatePrestamoDinero(lastFolio: any) {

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
    else if (this.cliente === 0 || this.cliente === undefined || this.cliente === '' || this.cliente === null) {
      window.alert("Selecciona un productor")
    }
    else {
      this.createPrestamoDinero();
    }
    

  }

  createPrestamoDinero() {

    var b, c
    var bank, client

  
    


      for (let b of this.nombreBanco) {
        bank = b.codigo;
      }

    


    for (let c of this.nombreCliente) {
      client = c.codigo;
    }




    const newPrestamoDinero : PrestamoDinero = {

    TipoDoc: "PRÉSTAMO MONETARIO",
    Fecha: this.today.toString(),
    Folio: this.folio,
    Prestatario: client,
    FormaDePago: this.formaPago,
    Banco: bank,
    Importe: this.montoAbono,
    ConceptoDiverso: this.conceptoDiverso,
    Estado: "ACTIVA",
    Responsable: this.responsable,
    }
    console.log(newPrestamoDinero);
    this.savePrestamoDinero(newPrestamoDinero);
  }

  savePrestamoDinero(newPrestamoDinero: PrestamoDinero) {
    this.apiPrestamoDinero.addCredito(newPrestamoDinero).subscribe((response)=>{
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
  
  
      this.apiPrestamoDinero.findCredito().subscribe((desc: any)=> {
        this.data = desc.filter((x: any)=> x.folio === Number(folio));
      
        if (this.data.length === 0 && folio != undefined) {
          window.alert("Este folio no existe");
          this.isLoading = false;
        }
        else {


          this.searchData.dato = {
            title: 'PRÉSTAMO MONETARIO',
            datos: this.data,
            folio: result,
            person: 'PRODUCTOR',
    
          }  

          this._route.navigate(['/buscarnotacobranza']);
          this.isLoading = false;
    }
    })
  }
  })

  
  }
  canExit() {
    if (this.cliente || this.banco || this.montoAbono || this.formaPago || this.conceptoDiverso) {
      return confirm("La información de la página se perderá, asegurate de guardar la información antes de salir");
    }else {
      return true;
    }
  }

  print() {

    var saldo, client, bank,saldoFinal
    for (let c of this.nombreCliente) {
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

    const printPrestamoDinero: PrintCobranza = {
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

    this.storeData.saveData('cobranza',printPrestamoDinero);


    this._route.navigate(['/imprimircobranza']);

  }

}
