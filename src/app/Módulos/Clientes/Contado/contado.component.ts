import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ManiobrasformComponent } from 'src/app/maniobrasform/maniobrasform.component';
import { Contado } from 'src/app/models/contado';
import { Maniobra } from 'src/app/models/maniobra';
import { ApiClienteService } from 'src/app/services/api-cliente.service';
import { ApiContadoService } from 'src/app/services/api-contado.service';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiManiobrasService } from 'src/app/services/api-maniobras.service';
import { ApiProductosService } from 'src/app/services/api-productos.service';
import { PrintCreditoService } from 'src/app/services/print-credito.service';
import { TipoNotaService } from 'src/app/services/tipo-nota.service';
import { BultosComponent } from 'src/app/bultos/bultos.component';
import { SearchcreditoComponent } from '../Crédito/searchcredito/searchcredito.component';
import { DataserviceService } from 'src/app/services/dataservice.service';
import { DestinosclientesComponent } from 'src/app/destinosclientes/destinosclientes.component';

@Component({
    selector: 'app-contado',
    templateUrl: './contado.component.html',
    styleUrls: ['./contado.component.scss'],
    standalone: false
})
export class ContadoComponent implements OnInit {
  @Input() clientecodigo!: string;
  @Input() nombre!: string;
  @Input() limite!: string;

  @Input() total: number = 0;
  @Input() total1: number = 0;
  @Input() total2: number = 0;
  @Input() total3: number = 0 ;
  @Input() total4: number = 0;
  @Input() total5: number = 0;

  @Input() cantidad: number = 0;
  @Input() cantidad1: number = 0;
  @Input() cantidad2: number = 0;
  @Input() cantidad3: number = 0;
  @Input() cantidad4: number = 0;
  @Input() cantidad5: number = 0;

  @Input() codigo!: string;
  @Input() codigo1!: string;
  @Input() codigo2!: string;
  @Input() codigo3!: string;
  @Input() codigo4!: string;
  @Input() codigo5!: string;


  @Input() concepto!: string;
  @Input() concepto1!: string;
  @Input() concepto2!: string;
  @Input() concepto3!: string;
  @Input() concepto4!: string;
  @Input() concepto5!: string;


  @Input() precio: number = 0;
  @Input() precio1: number = 0;
  @Input() precio2: number = 0;
  @Input() precio3: number = 0;
  @Input() precio4: number = 0;
  @Input() precio5: number = 0;

  @Input() importe: number = 0;
  @Input() importe1: number = 0;
  @Input() importe2: number = 0;
  @Input() importe3: number = 0;
  @Input() importe4: number = 0;
  @Input() importe5: number = 0;

  @Input() precioCarga: number = 0;
  @Input() precioCarga1: number = 0;
  @Input() precioCarga2: number = 0;
  @Input() precioCarga3: number = 0;
  @Input() precioCarga4: number = 0;
  @Input() precioCarga5: number = 0;

  @Input() precioDescarga: number = 0;
  @Input() precioDescarga1: number = 0;
  @Input() precioDescarga2: number = 0;
  @Input() precioDescarga3: number = 0;
  @Input() precioDescarga4: number = 0;
  @Input() precioDescarga5: number = 0;

  @Input() precioCargaDescarga: number = 0;
  @Input() precioCargaDescarga1: number = 0;
  @Input() precioCargaDescarga2: number = 0;
  @Input() precioCargaDescarga3: number = 0;
  @Input() precioCargaDescarga4: number = 0;
  @Input() precioCargaDescarga5: number = 0;


  t1!: any[];
  t2!: any[];
  t3!: any[];
  t4!: any[];
  t5!: any[];
  t6!: any[];
  
  @Output() dataCreditoEvent = new EventEmitter<{info: any}>();

public tipoDoc!: string;
public estado!: string;
id = 1;

  banco: string = "ELEAZAR";
  bancos!: any[]
  public list!:any[]
  public preciosCarga!: number[]
  public preciosDescarga!: number[]
  public preciosCargaDescarga!: number[]
  folio: any;
  today!: any;
  folioAnterior: any;
  notaCredito: any;
  searchedNote: any;
  folioManiobra!: bigint;
  data!: string;
  maniobrasData: any;
  fecha: any;
  saldo: any;
  isLoading!: boolean;
  fechaMaxima!: any;
  cliente!: any;
  nombreBanco!: any;
  
  public cantidades!: number[]
  src = '';
  isPdfLoaded = false;
  tarifaManiobra!: any;
  tarifa!: any;

  acumTarifas: number[] = [];
  totalManiobras!: number;
  m!: number;
  formaPago!: any;


  constructor(
    private apiContado : ApiContadoService,
    public snackBar: MatSnackBar,
    public dialog: MatDialog,
    private _route: Router,
    private apiManiobras: ApiManiobrasService,
    private apiProductoCatalogo: ApiProductosService,
    private dialogBulto: MatDialog,
    private printCredito: PrintCreditoService,
    private apiCliente: ApiClienteService,
    private tipoNota: TipoNotaService,
    private apiFolio: ApiGeneralDataService,
    private searchData: DataserviceService,
    private apiBancos: ApiGeneralDataService
    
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
      this.getFolios()
    this.getCredito()
    this.getBancos();
    this.findFolioManiobras()
      this.isLoading = false;
    }, 500);
    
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

  getBancos() {
    this.apiBancos.getListaBancos().subscribe((data: any)=> {
      this.bancos = data;
  })
  }
  

  getCredito() {
    this.apiContado.getContado().subscribe((data: any)=> {
      this.notaCredito = data;
    })
  }

  getFolios() {
    this.apiFolio.getFolio("/CONTADO").subscribe((a:any) => {
      this.folio = a + 1;
      this.folioAnterior = a;
      
    })
  }

  importeEventHander(eventData: {total: number, cantidad: number, codigo: string ,concepto: string, precio: number, importe: number, precioCarga: number, precioDescarga: number, precioCargaDescarga: number},id:any) {
    switch(id) {
      case(1): {
        this.total = eventData.total
        this.cantidad = eventData.cantidad
        this.codigo = eventData.codigo
        this.concepto = eventData.concepto
        this.precio = eventData.precio
        this.importe = eventData.importe
        this.precioCarga = eventData.precioCarga
        this.precioDescarga = eventData.precioDescarga
        this.precioCargaDescarga = eventData.precioCargaDescarga
        this.cantidades = [
          this.cantidad
        ]
        this.preciosCarga = [
          this.precioCarga
        ]
        this.preciosDescarga = [
          this.precioDescarga
        ]
        this.preciosCargaDescarga = [
          this.precioCargaDescarga
        ]

        
        
        break;
      }
      case(2): {
        this.total1 = eventData.total
        this.cantidad1 = eventData.cantidad
        this.codigo1 = eventData.codigo
        this.concepto1 = eventData.concepto
        this.precio1 = eventData.precio
        this.importe1 = eventData.importe
        this.precioCarga1 = eventData.precioCarga
        this.precioDescarga1 = eventData.precioDescarga
        this.precioCargaDescarga1 = eventData.precioCargaDescarga

        this.cantidades = [
          this.cantidad,
          this.cantidad1
        ]
        this.preciosCarga = [
          this.precioCarga,
          this.precioCarga1
        ]
        this.preciosDescarga = [
          this.precioDescarga,
          this.precioDescarga1
        ]
        this.preciosCargaDescarga = [
          this.precioCargaDescarga,
          this.precioCargaDescarga1
        ]

        break;
      }
      case(3): {
        this.total2 = eventData.total
        this.cantidad2 = eventData.cantidad
        this.codigo2 = eventData.codigo
        this.concepto2 = eventData.concepto
        this.precio2 = eventData.precio
        this.importe2 = eventData.importe
        this.precioCarga2 = eventData.precioCarga
        this.precioDescarga2 = eventData.precioDescarga
        this.precioCargaDescarga2 = eventData.precioCargaDescarga

        this.cantidades = [
          this.cantidad,
          this.cantidad1,
          this.cantidad2
        ]
        this.preciosCarga = [
          this.precioCarga,
          this.precioCarga1,
          this.precioCarga2

        ]
        this.preciosDescarga = [
          this.precioDescarga,
          this.precioDescarga1,
          this.precioDescarga2
        ]
        this.preciosCargaDescarga = [
          this.precioCargaDescarga,
          this.precioCargaDescarga1,
          this.precioCargaDescarga2
        ]
        
        break;
      }
      case(4): {
        this.total3 = eventData.total
        this.cantidad3 = eventData.cantidad
        this.codigo3 = eventData.codigo
        this.concepto3 = eventData.concepto
        this.precio3 = eventData.precio
        this.importe3 = eventData.importe
        this.precioCarga3 = eventData.precioCarga
        this.precioDescarga3 = eventData.precioDescarga
        this.precioCargaDescarga3 = eventData.precioCargaDescarga
        this.cantidades = [
          this.cantidad,
          this.cantidad1,
          this.cantidad2,
          this.cantidad3
        ]
        this.preciosCarga = [
          this.precioCarga,
          this.precioCarga1,
          this.precioCarga2,
          this.precioCarga3,
        ]
        this.preciosDescarga = [
          this.precioDescarga,
          this.precioDescarga1,
          this.precioDescarga2,
          this.precioDescarga3
        ]
        this.preciosCargaDescarga = [
          this.precioCargaDescarga,
          this.precioCargaDescarga1,
          this.precioCargaDescarga2,
          this.precioCargaDescarga3
        ]

        break;
      }
      case(5): {
        this.total4 = eventData.total
        this.cantidad4 = eventData.cantidad
        this.codigo4 = eventData.codigo
        this.concepto4 = eventData.concepto
        this.precio4 = eventData.precio
        this.importe4 = eventData.importe
        this.precioCarga4 = eventData.precioCarga
        this.precioDescarga4 = eventData.precioDescarga
        this.precioCargaDescarga4 = eventData.precioCargaDescarga

        this.cantidades = [
          this.cantidad,
          this.cantidad1,
          this.cantidad2,
          this.cantidad3,
          this.cantidad4
        ]
        this.preciosCarga = [
          this.precioCarga,
          this.precioCarga1,
          this.precioCarga2,
          this.precioCarga3,
          this.precioCarga4
        ]
        this.preciosDescarga = [
          this.precioDescarga,
          this.precioDescarga1,
          this.precioDescarga2,
          this.precioDescarga3,
          this.precioDescarga4
        ]
        this.preciosCargaDescarga = [
          this.precioCargaDescarga,
          this.precioCargaDescarga1,
          this.precioCargaDescarga2,
          this.precioCargaDescarga3,
          this.precioCargaDescarga4
        ]


        break;
      }
      case(6): {
        this.total5 = eventData.total
        this.cantidad5 = eventData.cantidad
        this.codigo5 = eventData.codigo
        this.concepto5 = eventData.concepto
        this.precio5 = eventData.precio
        this.importe5 = eventData.importe
        this.precioCarga5 = eventData.precioCarga
        this.precioDescarga5 = eventData.precioDescarga
        this.precioCargaDescarga5 = eventData.precioCargaDescarga
        this.cantidades = [
          this.cantidad,
          this.cantidad1,
          this.cantidad2,
          this.cantidad3,
          this.cantidad4,
          this.cantidad5
        ]
        this.preciosCarga = [
          this.precioCarga,
          this.precioCarga1,
          this.precioCarga2,
          this.precioCarga3,
          this.precioCarga4,
          this.precioCarga5
        ]
        this.preciosDescarga = [
          this.precioDescarga,
          this.precioDescarga1,
          this.precioDescarga2,
          this.precioDescarga3,
          this.precioDescarga4,
          this.precioDescarga5
        ]
        this.preciosCargaDescarga = [
          this.precioCargaDescarga,
          this.precioCargaDescarga1,
          this.precioCargaDescarga2,
          this.precioCargaDescarga3,
          this.precioCargaDescarga4,
          this.precioCargaDescarga5
        ]
        break;
      }
    }
  }

  clienteEventHander(eventData: {clientecodigo: string, nombre: string, limite: string, saldoActual: number}) {
    this.clientecodigo = eventData.clientecodigo;
    this.nombre = eventData.nombre;
    this.limite = eventData.limite;
    this.saldo = eventData.saldoActual;
  }

  getImporte() {
    this.total = this.importe1;
  }

  reload() {
    window.location.reload();
    this.getFolios()
  }

  lastFolio() {
    this.isLoading = true;
    setTimeout(() => {
      this.apiFolio.getFolio("/CONTADO").subscribe((a:any) => {
        var lastFolio = a;
        this.addContado(lastFolio)
      })
      this.isLoading = false;
    }, 500);

    
  }

  addContado(lastFolio: any) {

    if (this.folio === lastFolio) {
      window.alert("Este folio ya existe")
    }
    else if (this.clientecodigo === undefined){
      window.alert("Ingresa un cliente para continuar");
    }
    else if (this.cantidad === 0){
      window.alert("Ingresa una cantidad para continuar")
    }
    else if (this.codigo === undefined || this.codigo === ' ')  {
      window.alert("Ingresa un código de producto para continuar")
    }

    else if (this.formaPago === undefined || this.formaPago === 0)  {
      window.alert("Ingresa una forma de pago para continuar")
    }

    else if (this.banco === undefined || this.banco === ' ')  {
      window.alert("Ingresa un banco para continuar")
    }
    
    else {
  

     this.openDestinoDialog();

  }
  }

  
openDestinoDialog() {
  const newDialogDestinos = this.dialogBulto.open(DestinosclientesComponent, {
    width: '25%',
    disableClose: true,
    data: this.clientecodigo
  });

  newDialogDestinos.afterClosed().subscribe(result => {
    this.maniobrasData = result;
    console.log(result)
    this.addFirstRow();
    this.addFirstManiobra();

  })
  
}


  addNextRows(bank: any) {
    if (this.cantidad1!= 0 && this.codigo1!= undefined) {
      if (this.codigo1!= ' ') {
        const nuevoContado: Contado = {
          TipoDoc: 'CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo1,
          cantidad: this.cantidad1,
          concepto: this.concepto1,
          precio: this.precio1,
          importe: this.importe1,
          total: 0,
          bultos: 0,
           destino: this.maniobrasData[2],
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
          banco: this.banco
        };

      this.saveCredito(nuevoContado);
      }
    }

    if (this.cantidad2!= 0 && this.codigo2!= undefined) {
      if (this.codigo2!= ' ') {
        const nuevoContado: Contado = {
          TipoDoc: 'CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo2,
          cantidad: this.cantidad2,
          concepto: this.concepto2,
          precio: this.precio2,
          importe: this.importe2,
          total: 0,
          bultos: 0,
            destino: this.maniobrasData[2],
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
          banco: this.banco
        };
      this.saveCredito(nuevoContado);
      }
    }

    if (this.cantidad3!= 0 && this.codigo3!= undefined) {
      if (this.codigo3!= ' ') {
        const nuevoContado: Contado = {
          TipoDoc: 'CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo3,
          cantidad: this.cantidad3,
          concepto: this.concepto3,
          precio: this.precio3,
          importe: this.importe3,
          total: 0,
          bultos: 0,
            destino: this.maniobrasData[2],
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
          banco: this.banco
        };
      this.saveCredito(nuevoContado);

      }
    }

    if (this.cantidad4!= 0 && this.codigo4!= undefined) {
      if (this.codigo4!= ' ') {
        const nuevoContado: Contado = {
          TipoDoc: 'CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo4,
          cantidad: this.cantidad4,
          concepto: this.concepto4,
          precio: this.precio4,
          importe: this.importe4,
          total: 0,
          bultos: 0,
            destino: this.maniobrasData[2],
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
          banco: this.banco
        };

      this.saveCredito(nuevoContado);
      }
    }

    if (this.cantidad5!= 0 && this.codigo5!= undefined) {
      if (this.codigo5!= ' ') {
        const nuevoContado: Contado = {
          TipoDoc: 'CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo5,
          cantidad: this.cantidad5,
          concepto: this.concepto5,
          precio: this.precio5,
          importe: this.importe5,
          total: 0,
          bultos: 0,
            destino: this.maniobrasData[2],
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
          banco: this.banco
        };

      this.saveCredito(nuevoContado);
      }
    }

    window.alert("NOTA DE CONTADO REGISTRADA");

  }

  addFirstRow() {

  

    const nuevoContado: Contado = {
      TipoDoc: 'CONTADO',
      Fecha: this.today.toString(),
      Folio: this.folio,
      cliente: this.clientecodigo,
      codigo: this.codigo,
      cantidad: this.cantidad,
      concepto: this.concepto,
      precio: this.precio,
      importe: this.importe,
      total: (this.importe + this.importe1 + this.importe2 + this.importe3 + this.importe4 + this.importe5),
      bultos: this.maniobrasData[3],
      destino: this.maniobrasData[2],
      estado: 'ACTIVA',
      responsable: this.responsable,
      formaDePago: this.formaPago,
      banco: this.banco
    };

  this.saveCredito(nuevoContado);
  this.addNextRows(this.banco);
  }


saveCredito(nuevoContado: Contado) {
  
  this.apiContado.addContado(nuevoContado).subscribe(response => {
    if(response.exito === 1) {
        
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
    this.apiContado.findContado().subscribe((desc: any)=> {
      this.data = desc.filter((x: any)=> x.folio === Number(folio));
      if (this.data.length === 0 && folio != undefined) {
        window.alert("Este folio no existe");
        this.isLoading = false;
      }
      else {
        this.searchData.dato = {
          title: 'CONTADO',
          datos: this.data,
          folio: result,
          person: 'CLIENTE',
          bancos: true,
          cancelAccess: true
  
        }
        this._route.navigate(['/buscarnotacredito']);
        this.isLoading = false;
      }
      
    })
  }
  })
  
}
 


openBultosDialog() {

      this.sendData();
      this._route.navigate(['/imprimircontado'])

}


/*addFirstManiobra(qCodigo: string, qCantidad: number, qConcepto: string, qTarifa: number, qMonto: number, qTotal: number) {

  const nuevaManiobra: Maniobra = {
    TipoDoc: "MANIOBRAS",
    Fecha: this.today.toString(),
    Folio: this.folioManiobra,
    cliente: this.clientecodigo,
    tipodenota: "CONTADO",
    Foliodenota: this.folio,
    cantidad: qCantidad,
    codigo:  qCodigo,
    concepto: qConcepto,
    chofer: this.maniobrasData[1] ,
    maniobra: this.maniobrasData[0] , 
    tarifa:  qTarifa ,
    importe: qMonto  ,
    total: qTotal,
    estado: 'ACTIVA' ,
    responsable: this.responsable,
  };

  
  this.saveManiobra(nuevaManiobra);
  
  
}
*/

addFirstManiobra() {

  let tar: number = 0;

  if (this.maniobrasData[0] === "CARGA") {
    tar = this.precioCarga
  }
  else if (this.maniobrasData[0] === "DESCARGA") {
    tar = this.precioDescarga
  }
  else if (this.maniobrasData[0] === "CARGA Y DESCARGA") {
    tar = this.precioCargaDescarga
  }
  else {
    tar = 0;
  }


  const nuevaManiobra: Maniobra = {
    TipoDoc: "MANIOBRAS",
    Fecha: this.today.toString(),
    Folio: this.folioManiobra,
    cliente: this.clientecodigo,
    tipodenota: "CONTADO",
    Foliodenota: this.folio,
    cantidad: this.cantidad,
    codigo:  this.codigo,
    concepto: this.concepto,
    chofer: this.maniobrasData[1],
    maniobra: this.maniobrasData[0], 
    tarifa:  tar,
    importe: tar * this.cantidad ,
    total: 0,
    estado: 'ACTIVA' ,
    bultos: this.maniobrasData[3],
    responsable: this.responsable,
  };

this.saveManiobra(nuevaManiobra);
this.addNextManiobraRows();

}



addNextManiobraRows() {

  if (this.cantidad1!= 0 && this.codigo1!= undefined) {
    if (this.codigo1!= ' ') {
      let tar: number = 0;

    if (this.maniobrasData[0] === "CARGA") {
      tar = this.precioCarga1
    }
    else if (this.maniobrasData[0] === "DESCARGA") {
      tar = this.precioDescarga1
    }
    else if (this.maniobrasData[0] === "CARGA Y DESCARGA") {
      tar = this.precioCargaDescarga1
    }
    else {
      tar = 0;
    }

    const nuevaManiobra: Maniobra = {
      TipoDoc: "MANIOBRAS",
      Fecha: this.today.toString(),
      Folio: this.folioManiobra,
      cliente: this.clientecodigo,
      tipodenota: "CONTADO",
      Foliodenota: this.folio,
      cantidad: this.cantidad1,
      codigo:  this.codigo1,
      concepto: this.concepto1,
      chofer: this.maniobrasData[1] ,
      maniobra: this.maniobrasData[0] , 
      tarifa:  tar,
      importe: tar * this.cantidad1 ,
      total: 0,
      estado: 'ACTIVA' ,
      bultos: 0,
      responsable: this.responsable,
    };

    this.saveManiobra(nuevaManiobra);
    }
  }


  if (this.cantidad2!= 0 && this.codigo2!= undefined) {
    if (this.codigo2!= ' ') {
    let tar: number = 0;

  if (this.maniobrasData[0] === "CARGA") {
    tar = this.precioCarga2
  }
  else if (this.maniobrasData[0] === "DESCARGA") {
    tar = this.precioDescarga2
  }
  else if (this.maniobrasData[0] === "CARGA Y DESCARGA") {
    tar = this.precioCargaDescarga2
  }
  else {
    tar = 0;
  }

  const nuevaManiobra: Maniobra = {
    TipoDoc: "MANIOBRAS",
    Fecha: this.today.toString(),
    Folio: this.folioManiobra,
    cliente: this.clientecodigo,
    tipodenota: "CONTADO",
    Foliodenota: this.folio,
    cantidad: this.cantidad2,
    codigo:  this.codigo2,
    concepto: this.concepto2,
    chofer: this.maniobrasData[1] ,
    maniobra: this.maniobrasData[0] , 
    tarifa:  tar,
    importe: tar * this.cantidad2 ,
    total: 0,
    estado: 'ACTIVA' ,
    bultos: 0,
    responsable: this.responsable,
  };

this.saveManiobra(nuevaManiobra);
    }
  }


  if (this.cantidad3!= 0 && this.codigo3!= undefined) {
    if (this.codigo3!= ' ') {
      let tar: number = 0;

  if (this.maniobrasData[0] === "CARGA") {
    tar = this.precioCarga3
  }
  else if (this.maniobrasData[0] === "DESCARGA") {
    tar = this.precioDescarga3
  }
  else if (this.maniobrasData[0] === "CARGA Y DESCARGA") {
    tar = this.precioCargaDescarga3
  }
  else {
    tar = 0;
  }

  const nuevaManiobra: Maniobra = {
    TipoDoc: "MANIOBRAS",
    Fecha: this.today.toString(),
    Folio: this.folioManiobra,
    cliente: this.clientecodigo,
    tipodenota: "CONTADO",
    Foliodenota: this.folio,
    cantidad: this.cantidad3,
    codigo:  this.codigo3,
    concepto: this.concepto3,
    chofer: this.maniobrasData[1] ,
    maniobra: this.maniobrasData[0] , 
    tarifa:  tar,
    importe: tar * this.cantidad3 ,
    total: 0,
    estado: 'ACTIVA' ,
    bultos: 0,
    responsable: this.responsable,
  };

this.saveManiobra(nuevaManiobra);
    }
  }


  if (this.cantidad4!= 0 && this.codigo4!= undefined) {
    if (this.codigo4!= ' ') {
      let tar: number = 0;

  if (this.maniobrasData[0] === "CARGA") {
    tar = this.precioCarga4
  }
  else if (this.maniobrasData[0] === "DESCARGA") {
    tar = this.precioDescarga4
  }
  else if (this.maniobrasData[0] === "CARGA Y DESCARGA") {
    tar = this.precioCargaDescarga4
  }
  else {
    tar = 0;
  }

  const nuevaManiobra: Maniobra = {
    TipoDoc: "MANIOBRAS",
    Fecha: this.today.toString(),
    Folio: this.folioManiobra,
    cliente: this.clientecodigo,
    tipodenota: "CONTADO",
    Foliodenota: this.folio,
    cantidad: this.cantidad4,
    codigo:  this.codigo4,
    concepto: this.concepto4,
    chofer: this.maniobrasData[1] ,
    maniobra: this.maniobrasData[0] , 
    tarifa:  tar,
    importe: tar * this.cantidad4 ,
    total: 0,
    estado: 'ACTIVA' ,
    bultos: 0,
    responsable: this.responsable,
  };

this.saveManiobra(nuevaManiobra);
    }
  }


  if (this.cantidad5!= 0 && this.codigo5!= undefined) {
    if (this.codigo5!= ' ') {
      let tar: number = 0;

  if (this.maniobrasData[0] === "CARGA") {
    tar = this.precioCarga5
  }
  else if (this.maniobrasData[0] === "DESCARGA") {
    tar = this.precioDescarga5
  }
  else if (this.maniobrasData[0] === "CARGA Y DESCARGA") {
    tar = this.precioCargaDescarga5
  }
  else {
    tar = 0;
  }

  const nuevaManiobra: Maniobra = {
    TipoDoc: "MANIOBRAS",
    Fecha: this.today.toString(),
    Folio: this.folioManiobra,
    cliente: this.clientecodigo,
    tipodenota: "CONTADO",
    Foliodenota: this.folio,
    cantidad: this.cantidad5,
    codigo:  this.codigo5,
    concepto: this.concepto5,
    chofer: this.maniobrasData[1] ,
    maniobra: this.maniobrasData[0] , 
    tarifa:  tar,
    importe: tar * this.cantidad5 ,
    total: 0,
    estado: 'ACTIVA' ,
    bultos: 0,
    responsable: this.responsable,
  };

this.saveManiobra(nuevaManiobra);
    }
  }

  window.alert("MANIOBRA REGISTRADA");

}

findFolioManiobras() {
  this.apiManiobras.getFolio().subscribe((desc: any)=> {
    this.folioManiobra = desc + 1;
})

}





/*addManiobras() {

  var arr: { cantidad: number; codigo: string; concepto: string; tarifa: number; importe: number; }[] = [];
  var maniobra: string;
  var tar: number = 0;
  var sum: number = 0;
  var tot: number = 0;

 maniobra = this.maniobrasData[0];
 let codigos = [
    this.codigo,
    this.codigo1,
    this.codigo2,
    this.codigo3,
    this.codigo4,
    this.codigo5,
  ]

  const cantidades = [
    this.cantidad,
    this.cantidad1,
    this.cantidad2,
    this.cantidad3,
    this.cantidad4,
    this.cantidad5
  ]

  const conceptos = [
    this.concepto,
    this.concepto1,
    this.concepto2,
    this.concepto3,
    this.concepto4,
    this.concepto5
  ]



  codigos = codigos.filter(function( element ) {
    return element !== undefined;
 });


    for (let i = 0; i < codigos.length; i++) {
      if (codigos[i] != undefined || codigos[i] != '') {

            if (maniobra === 'CARGA') {
           

              tar = this.preciosCarga[i]
              
            }
            else if (maniobra === 'DESCARGA') {
              tar = this.preciosDescarga[i]
            }
            else if (maniobra === 'CARGA Y DESCARGA') {
              tar = this.preciosCargaDescarga[i]
            }
            else if (maniobra === 'SIN MANIOBRAS') {
              tar = 0;
            }
          }

        

          arr.push({
            cantidad: cantidades[i],
            codigo: codigos[i],
            concepto: conceptos[i],
            tarifa: tar,
            importe: cantidades[i] * tar
          })

          if (arr.length === codigos.length) {
            for(let x of arr) {
              sum += x.importe
            }
          }
          else {
            sum = 0;
          }      

          tot = sum;
          
          if (i != 0) {
            setTimeout(() => {
              this.addFirstManiobra(codigos[i],cantidades[i], conceptos[i],tar,cantidades[i] * tar, tot);   
           }, 2000);
          }
          else {
            this.addFirstManiobra(codigos[i],cantidades[i], conceptos[i],tar,cantidades[i] * tar, tot);  
          }
          
        }
      }
  */

saveManiobra(nuevaManiobra: any) {
  this.apiManiobras.addManiobra(nuevaManiobra).subscribe(response => {
    if(response.exito === 1) {
        
      }
    else if (response.exito === 0) {
        window.alert("Ocurrió un error, contacta soporte")}
})
}

sendData() {

  var today = new Date();
  var dd = String(today.getDate()).padStart(2, '0');
  var mm = String(today.getMonth() + 1).padStart(2, '0');
  var yyyy = today.getFullYear();

  var date = dd + '/' + mm + '/' + yyyy;


 let generalData = [this.clientecodigo, this.nombre, this.folio, this.maniobrasData[3], date, this.saldo, this.maniobrasData[2]]
 let row0 = [this.cantidad, this.codigo, this.concepto, this.precio, this.importe]
 let row1 = [this.cantidad1, this.codigo1, this.concepto1, this.precio1, this.importe1]
 let row2 = [this.cantidad2, this.codigo2, this.concepto2, this.precio2, this.importe2] 
 let row3 = [this.cantidad3, this.codigo3, this.concepto3, this.precio3, this.importe3] 
 let row4 = [this.cantidad4, this.codigo4, this.concepto4, this.precio4, this.importe4] 
 let row5 = [this.cantidad5, this.codigo5, this.concepto5, this.precio5, this.importe5] 
 let total = this.importe + this.importe1 + this.importe2 + this.importe3 + this.importe4 + this.importe5


  this.printCredito.generalData = generalData;
  this.printCredito.total = total;

if(row0[0]!=0) {this.printCredito.row0 = row0} else {this.printCredito.row0 = ['','','','','']}
if(row1[0]!=0) {this.printCredito.row1 = row1} else {this.printCredito.row1 = ['','','','','']}
if(row2[0]!=0) {this.printCredito.row2 = row2} else {this.printCredito.row2 = ['','','','','']}
if(row3[0]!=0) {this.printCredito.row3 = row3} else {this.printCredito.row3 = ['','','','','']}
if(row4[0]!=0) {this.printCredito.row4 = row4} else {this.printCredito.row4 = ['','','','','']}
if(row5[0]!=0) {this.printCredito.row5 = row5} else {this.printCredito.row5 = ['','','','','']}

}

canExit() {
  if (this.codigo || this.cantidad || this.clientecodigo || this.precio || this.importe) {
    return confirm("La información de la página se perderá, asegurate de guardar la información antes de salir");

  }else {
    return true;
  }
}
    } 
    

