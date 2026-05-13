import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ManiobrasformComponent } from 'src/app/maniobrasform/maniobrasform.component';
import { Cribas } from 'src/app/models/cribas';
import { EBoleta } from 'src/app/models/eboleta';
import { Filter } from 'src/app/models/filter';
import { Maniobra } from 'src/app/models/maniobra';
import { Transporte } from 'src/app/models/transporte';
import { ApiCribasService } from 'src/app/services/api-cribas.service';
import { ApiEBoletaService } from 'src/app/services/api-eboleta.service';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiListaProductoService } from 'src/app/services/api-lista-producto.service';
import { ApiManiobrasService } from 'src/app/services/api-maniobras.service';
import { ApiProductorService } from 'src/app/services/api-productor.service';
import { ApiProductosService } from 'src/app/services/api-productos.service';
import { ApiReportesClientesService } from 'src/app/services/api-reportes-clientes.service';
import { ApiTransporteService } from 'src/app/services/api-transporte.service';

@Component({
    selector: 'app-cribas',
    templateUrl: './cribas.component.html',
    styleUrls: ['./cribas.component.scss'],
    standalone: false
})
export class CribasComponent {

  folio!: number;
  today!: any;
  estadoBoleta: string = "ACTIVA"
  folioCompra!: number;
  descripcion!: any;
  codigos!: any;
  producto!: any;
  cantidad!: number;
  precio!: number;
  importe!: number;
  concepto!: string;
  chofer: string = '';
  lineasTransportistas!: any;
  telefono: string = '';
  placas: string = '';
  modelo: string = '';
  tarifa: number = 0;
  importeT!: number;
  descuento: number = 0;
  total!: number;
  proveedores!: any;
  proveedor!: string;
  lineaTransportista!: string;
  nombreProveedor!: any;
  codigoProducto!: string;
  codigoProveedor!: string;
  proveedorData!: any;
  codigoTransportista!: any;
  transportistaData!: any;
  maniobrasData!:any;
  tarifaManiobra!:any;
  folioManiobra!: bigint;
  boletaData!: any;
  transporteData!: any;
  transporteNoAplica!: any;
  isLoading!: boolean;
  sacos!: number;
  fechaMaxima!: any;
  fechaInicial!: any;
  fechaFinal!: any;
  dataReporte!: any;
  dataReporteAnterior!: any;
  userData!: any;
  saldoInicial!: any;
  saldoActual!: any;

  
  constructor(
    private apiFolio: ApiGeneralDataService,
    private apiLista: ApiProductorService,
    private snackBar: MatSnackBar,
    public dialogManiobra: MatDialog,
    private apiBoleta: ApiCribasService,
    private dialogSearch: MatDialog,
    private apiReporte: ApiReportesClientesService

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
    
    this.getFoliosBoleta();
    this.getListaProveedores();
      this.isLoading = false;
    }, 500);
    
  }

  print() {
    window.print();
  }

  formatAmount(event: Event, header: string) {
    const input = event.target as HTMLInputElement;
    if (input) {
      let value = input.value.replace(/\D/g, '');
      value = (Number(value) / 100).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });


      input.value = value;

      const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ""));

      if (header === 'tarifa') {
        this.tarifa = numericValue;
      }
      else if (header === 'precioCompra') {
        this.precio = numericValue;
      }
     
    }
  }

  filter() {

    
    const filters: Filter = {
      Usuario: this.proveedor,
      FechaInicial: this.fechaInicial,
      FechaFinal: this.fechaFinal,
      
    }
   
  
    this.fechaInicial = filters.FechaInicial;
    this.fechaFinal = filters.FechaFinal;


    if (filters.Usuario === undefined || filters.Usuario === '') {
      window.alert("Ingresa un productor");
      
    }
    else if (filters.FechaInicial === undefined || filters.FechaInicial === null || filters.FechaFinal === '') {
      window.alert("Ingresa una fecha inicial");
      
    }
    else if (filters.FechaFinal === undefined || filters.FechaFinal === null || filters.FechaFinal === '') {
      window.alert("Ingresa una fecha final");
      
    }
    else {
      this.generateReporte(filters);
      
    }
  }
  
  generateReporte(filters: Filter) {
    this.isLoading = true;
   
    this.apiReporte.getData(filters, '/cortecribas').subscribe(res=> {
      this.dataReporte = res.dataActual;
      this.valoresAcumulados(this.dataReporte);
    })
 

 
}


valoresAcumulados(dataReporte: any) {

  let totalesAcum: number[] = []
  let sum = 0;

  for (let i = 0; i < dataReporte.length; i++) {
    sum += dataReporte[i].cantidad;
   
  } 

  this.sacos = sum;
  console.log(this.saldoActual);
  this.isLoading = false;

}


  getListaProveedores() {
    this.apiLista.getListaProductores().subscribe((data:any)=> {
      this.proveedores = data;
    })
  }


  getFoliosBoleta() {
    this.apiFolio.getFolio("/CRIBA").subscribe((a:any) => {
      this.folio = a + 1;
      console.log(this.folio);
    })
  }

  reload() {
    window.location.reload();
    this.getFoliosBoleta();
  }

  lastFolio() {
    this.isLoading = true;
    setTimeout(() => {
      this.apiFolio.getFolio("/CRIBA").subscribe((a:any) => {
        var lastFolio = a;
        this.validateBoleta(lastFolio);
      })
      this.isLoading = false;
    }, 500);

   
  }


  validateBoleta(lastFolio: any) {

    if (this.folio === lastFolio) {
      window.alert("Este folio ya existe")
    }
    else if (this.proveedor === undefined || this.proveedor === '') {
      window.alert("Selecciona un productor válido")
    }
    else if (this.sacos === undefined || this.sacos === 0 || this.sacos === null) {
      window.alert("Ingresa el número de sacos")
    }
    else if (this.cantidad === undefined || this.cantidad === 0 || this.cantidad === null) {
      window.alert("Ingresa los kilogramos por saco")
    }
    else if (this.precio === undefined || this.precio === 0 || this.precio === null) {
      window.alert("Ingresa un precio válido")
    }
    else {
      console.log(this.proveedor)
      this.addBoleta(this.proveedor)

    
      //this.openManiobrasDialog();
      
    }
  }



  addBoleta(codigoProveedor: string) {
    const newBoleta: Cribas = {
      TipoDoc: 'CRIBAS',
      Fecha: this.today.toString(),
      Folio: this.folio,
      cliente: this.proveedor,
      sacos: this.sacos,
      kgssaco: this.cantidad,
      kgstotal: this.sacos * this.cantidad,
      preciocriba: this.precio,
      importe: this.precio * this.sacos * this.cantidad,
      total: this.precio * this.sacos * this.cantidad,
      estado: 'ACTIVA',
      responsable: this.responsable
    }

    this.saveBoleta(newBoleta);
  
  }



  /*getProveedorCode(id: any) {
    var item;

    this.apiLista.getListaProductores().subscribe((desc: any)=> {
      if (Number(id) == 0) {
        this.codigoProveedor = ''
      }
      else {
        this.proveedorData = desc.filter((codigo: any) => codigo.id === Number(id));
        for (item of this.proveedorData) {
          this.codigoProveedor = item.codigo;
        }
        
        this.addBoleta(this.codigoProveedor);

      }
    })
  }*/

  


  

      saveBoleta(nuevaBoleta: Cribas) {
        this.apiBoleta.addCobranza(nuevaBoleta).subscribe(response => {
          if(response.exito === 1) {
              window.alert("Criba registrada");
          }
        else if (response.exito === 0) {
            window.alert("Ocurrió un error, contacta soporte")}
    })
      }

     
      canExit() {
        if (this.producto || this.proveedor || this.cantidad || this.precio || this.importe || this.concepto || this.chofer || this.lineaTransportista
          || this.telefono || this.placas || this.modelo || this.tarifa || this.descuento) {
            return confirm("La información de la página se perderá, asegurate de guardar la información antes de salir");
        }else {
          return true;
        }
      }

}
