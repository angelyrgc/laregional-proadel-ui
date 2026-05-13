import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SearchcreditoComponent } from 'src/app/Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { InsumoContado } from 'src/app/models/insumoscontado';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiInsumosContadoService } from 'src/app/services/api-insumos-contado.service';
import { ApiInsumosCreditoService } from 'src/app/services/api-insumos-credito.service';
import { DataserviceService } from 'src/app/services/dataservice.service';
import { PrintCreditoService } from 'src/app/services/print-credito.service';
import { TipoNotaService } from 'src/app/services/tipo-nota.service';

@Component({
    selector: 'app-insumocontado',
    templateUrl: './insumocontado.component.html',
    styleUrls: ['./insumocontado.component.scss'],
    standalone: false
})
export class InsumocontadoComponent {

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


  public list!:any[]
  folio: any;
  today!: any;
  folioAnterior: any;
  notaCredito: any;
  searchedNote: any;
  FolioManiobra!: bigint;
  data!: string;
  maniobrasData: any;
  fecha: any;
  saldo: any;
  fechaMaxima!: any;
  cliente!: any;
  nombreBanco!: any;
  formaPago!: string;
  bancos!: any[]
  banco!: string
  
  public cantidades!: number[]
  src = '';
  isPdfLoaded = false;
  tarifaManiobra!: any;
  tarifa!: any;
  precioCarga!:any;
  precioDescarga!: any;
  precioCargaDescarga!: any;
  acumTarifas: number[] = [];
  totalManiobras!: number;
  m!: number;
  isLoading!: boolean;


  constructor(
    private apiInsumoContado : ApiInsumosContadoService,
    public snackBar: MatSnackBar,
    public dialogManiobra: MatDialog,
    private _route: Router,
    private tipoNota: TipoNotaService,
    private apiFolio: ApiGeneralDataService,
    private dialogBulto: MatDialog,
    private printCredito: PrintCreditoService,
    private searchData: DataserviceService,
    private dialog: MatDialog,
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
      this.getFolios();
      this.getCredito();
      this.getBancos();
      this.isLoading = false;
    }, 500)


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
    this.apiInsumoContado.getCredito().subscribe((data: any)=> {
      this.notaCredito = data;
    })
  }

  getFolios() {
    this.apiFolio.getFolio("/INSUMOCONTADO").subscribe((a:any) => {
      this.folio = a + 1;
      this.folioAnterior = a;
      
    })
  }

  importeEventHander(eventData: {total: number, cantidad: number, codigo: string ,concepto: string, precio: number, importe: number},id:any) {
    switch(id) {
      case(1): {
        this.total = eventData.total
        this.cantidad = eventData.cantidad
        this.codigo = eventData.codigo
        this.concepto = eventData.concepto
        this.precio = eventData.precio
        this.importe = eventData.importe
        this.cantidades = [
          this.cantidad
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
        this.cantidades = [
          this.cantidad,
          this.cantidad1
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
        this.cantidades = [
          this.cantidad,
          this.cantidad1,
          this.cantidad2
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
        this.cantidades = [
          this.cantidad,
          this.cantidad1,
          this.cantidad2,
          this.cantidad3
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
        this.cantidades = [
          this.cantidad,
          this.cantidad1,
          this.cantidad2,
          this.cantidad3,
          this.cantidad4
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
        this.cantidades = [
          this.cantidad,
          this.cantidad1,
          this.cantidad2,
          this.cantidad3,
          this.cantidad4,
          this.cantidad5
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
    this.getFolios();
 

    
  }

  lastFolio() {

    this.isLoading = true;

    setTimeout(() => {
      this.apiFolio.getFolio("/INSUMOCONTADO").subscribe((a:any) => {
        var lastFolio = a;
        this.addInsumoContado(lastFolio)
        this.isLoading = false;
      })
    },500)
    
  }


  addInsumoContado(lastFolio: any) {

    if (this.folio === lastFolio) {
      window.alert("Este folio ya existe")
    }
    else if (this.clientecodigo === undefined){
      window.alert("Ingresa un prductor para continuar");
    }
    else if (this.cantidad === 0){
      window.alert("Ingresa una cantidad para continuar")
    }
    else if (this.codigo === undefined || this.codigo === ' ')  {
      window.alert("Ingresa un código de insumo para continuar")
    }
    
    else {

      this.addFirstRow();

  }
  }

  addNextRows(bank: string) {
    if (this.cantidad1!= 0 && this.codigo1!= undefined) {
      if (this.codigo1!= ' ') {
        const nuevaCompra: InsumoContado = {
          TipoDoc: 'INSUMO A CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo1,
          cantidad: this.cantidad1,
          concepto: this.concepto1,
          precio: this.precio1,
          importe: this.importe1,
          total: 0,
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
          banco: bank
        };

      this.saveCredito(nuevaCompra);
      }
    }

    if (this.cantidad2!= 0 && this.codigo2!= undefined) {
      if (this.codigo2!= ' ') {
        const nuevaCompra: InsumoContado = {
          TipoDoc: 'INSUMO A CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo2,
          cantidad: this.cantidad2,
          concepto: this.concepto2,
          precio: this.precio2,
          importe: this.importe2,
          total: 0,
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
          banco: bank
        };
      this.saveCredito(nuevaCompra);
      }
    }

    if (this.cantidad3!= 0 && this.codigo3!= undefined) {
      if (this.codigo3!= ' ') {
        const nuevaCompra: InsumoContado = {
          TipoDoc: 'INSUMO A CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo3,
          cantidad: this.cantidad3,
          concepto: this.concepto3,
          precio: this.precio3,
          importe: this.importe3,
          total: 0,
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
          banco: bank
        };
      this.saveCredito(nuevaCompra);

      }
    }

    if (this.cantidad4!= 0 && this.codigo4!= undefined) {
      if (this.codigo4!= ' ') {
        const nuevaCompra: InsumoContado = {
          TipoDoc: 'INSUMO A CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo4,
          cantidad: this.cantidad4,
          concepto: this.concepto4,
          precio: this.precio4,
          importe: this.importe4,
          total: 0,
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
      banco: bank
        };

      this.saveCredito(nuevaCompra);
      }
    }

    if (this.cantidad5!= 0 && this.codigo5!= undefined) {
      if (this.codigo5!= ' ') {
        const nuevaCompra: InsumoContado = {
          TipoDoc: 'INSUMO A CONTADO',
          Fecha: this.today.toString(),
          Folio: this.folio,
          cliente: this.clientecodigo,
          codigo: this.codigo5,
          cantidad: this.cantidad5,
          concepto: this.concepto5,
          precio: this.precio5,
          importe: this.importe5,
          total: 0,
          estado: 'ACTIVA',
          responsable: this.responsable,
          formaDePago: this.formaPago,
          banco: bank
        };

      this.saveCredito(nuevaCompra);
      }
    }

    window.alert("NOTA DE INSUMO A CONTADO REGISTRADA");

  }

  addFirstRow() {

    var bank

    for (let b of this.nombreBanco) {
      bank = b.codigo;
    }

    const nuevaCompra: InsumoContado = {
      TipoDoc: 'INSUMO A CONTADO',
      Fecha: this.today.toString(),
      Folio: this.folio,
      cliente: this.clientecodigo,
      codigo: this.codigo,
      cantidad: this.cantidad,
      concepto: this.concepto,
      precio: this.precio,
      importe: this.importe,
      total: (this.importe + this.importe1 + this.importe2 + this.importe3 + this.importe4 + this.importe5),
      estado: 'ACTIVA',
      responsable: this.responsable,
      formaDePago: this.formaPago,
      banco: bank
    };

  this.saveCredito(nuevaCompra);
  this.addNextRows(bank);
  }


saveCredito(nuevaCompra: InsumoContado) {
  
  this.apiInsumoContado.addCredito(nuevaCompra).subscribe(response => {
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


    this.apiInsumoContado.findCredito().subscribe((desc: any)=> {
      this.data = desc.filter((x: any)=> x.folio === Number(folio));
      if (this.data.length === 0 && folio != undefined) {
        window.alert("Este folio no existe");
        this.isLoading = false;
      }
      else {

      this.searchData.dato = {
        title: 'INSUMO A CONTADO',
        datos: this.data,
        folio: result,
        person: 'PRODUCTOR',
        bancos: true

      }
      this._route.navigate(['/buscarnotacredito']);
      
      
   
      this.isLoading = false;
    }
    })
  }
  })
}
canExit() {
  if (this.codigo || this.cantidad || this.clientecodigo || this.precio || this.importe) {
    return confirm("La información de la página se perderá, asegurate de guardar la información antes de salir");

  }else {
    return true;
  }
}

openBultosDialog() {
  
    this.sendData(0);
    this._route.navigate(['/imprimircontado'])

  
}

sendData(bultos: number) {

  var today = new Date();
  var dd = String(today.getDate()).padStart(2, '0');
  var mm = String(today.getMonth() + 1).padStart(2, '0');
  var yyyy = today.getFullYear();

  var date = dd + '/' + mm + '/' + yyyy;


 let generalData = [this.clientecodigo, this.nombre, this.folio, bultos, date]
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

}
