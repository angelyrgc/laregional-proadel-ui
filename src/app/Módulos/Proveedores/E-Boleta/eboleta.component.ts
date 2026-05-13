import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ManiobrasformComponent } from 'src/app/maniobrasform/maniobrasform.component';
import { EBoleta } from 'src/app/models/eboleta';
import { Maniobra } from 'src/app/models/maniobra';
import { Transporte } from 'src/app/models/transporte';
import { TipoNotas } from 'src/app/models/tipoNotas';

import { ApiEBoletaService } from 'src/app/services/api-eboleta.service';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';

import { ApiListaProductoService } from 'src/app/services/api-lista-producto.service';
import { ApiManiobrasService } from 'src/app/services/api-maniobras.service';

import { ApiProductosService } from 'src/app/services/api-productos.service';
import { ApiTransporteService } from 'src/app/services/api-transporte.service';


@Component({
    selector: 'app-eboleta',
    templateUrl: './eboleta.component.html',
    styleUrls: ['./eboleta.component.scss'],
    standalone: false
})
export class EboletaComponent implements OnInit {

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
  fechaMaxima!: any;
  tipoNotas : TipoNotas [] = [
    {codigo: 'COMPRAS'},
    {codigo: 'PAGO CON PRODUCTO'}
  ]
  tipoNota!: string;
  

  constructor(
    private apiFolio: ApiGeneralDataService,
    private apiListaProducto: ApiListaProductoService,
    private apiLista: ApiGeneralDataService,
    private snackBar: MatSnackBar,
    public dialogManiobra: MatDialog,
    private apiManiobrasCatalogos: ApiProductosService,
    private apiManiobras: ApiManiobrasService,
    private apiBoleta: ApiEBoletaService,
    private apiTransporte: ApiTransporteService,
    private dialogSearch: MatDialog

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
      this.getListaProducto();
      this.getListaProveedores();
      this.getListaTransportistas();  
      this.findFolioManiobras();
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

  findFolioManiobras() {
    this.apiManiobras.getFolio().subscribe((desc: any)=> {
      this.folioManiobra = desc + 1;
  })
  
  }


  getListaProducto() {
    this.apiListaProducto.getListaProductos().subscribe((data: any)=> {
      this.codigos = data;
    })
  }

  getListaProveedores() {
    this.apiLista.getListaProveedores().subscribe((data:any)=> {
      this.proveedores = data;
    })
  }

  getListaTransportistas() {
    this.apiLista.getListaTransportistas().subscribe((data:any)=> {
      this.lineasTransportistas = data;
    })
  }

  getFoliosBoleta() {
    this.apiFolio.getFolio("/EBOLETA").subscribe((a:any) => {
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
      this.apiFolio.getFolio("/EBOLETA").subscribe((a:any) => {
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
      window.alert("Selecciona un proveedor válido")
    }
    else if (this.folioCompra === undefined || this.folioCompra === 0 || this.folioCompra === null) {
      window.alert("Ingresa el folio de compra")
    }
    else if (this.cantidad === undefined || this.cantidad === 0 || this.cantidad === null) {
      window.alert("Ingresa una cantidad válida ")
    }
    else if (this.producto === undefined || this.producto === 0 || this.producto === null) {
      window.alert("Ingresa un producto válido")
    }
    else if (this.precio === undefined || this.precio === 0 || this.precio === null) {
      window.alert("Ingresa un precio válido")
    }
    else {

      this.getProveedorCode(this.proveedor, this.maniobrasData);
      //this.openManiobrasDialog();
      
    }
  }

  validateTransporte(proveedor: string, maniobrasData: any) {

    //this.getProveedorCode(this.proveedor);
    

    if (this.lineaTransportista === undefined || this.lineaTransportista === '' || this.lineaTransportista === null) {
     
      this.placas = "NO APLICA"
      this.modelo = "NO APLICA"
      this.tarifa = 0
      this.descuento = 0
      this.total = 0
      this.chofer = "NO APLICA" 
      this.importeT = 0
      this.telefono = "NO APLICA"

      this.addTransporte("NO APLICA",proveedor, maniobrasData);
    }
    else {
      this.getTransportistaCode(this.lineaTransportista,proveedor, maniobrasData);
    }
  }

  addBoleta(codigoProveedor: string, maniobrasData: any) {
    const newBoleta: EBoleta = {
    TipoDoc: "E-BOLETA",
    Fecha: this.today.toString(),
    Folio: this.folio,
    Proveedor: codigoProveedor,
    FolioDeCompra: this.folioCompra,
    TipoNota: this.tipoNota,
    Cantidad: this.cantidad,
    Codigo: this.codigoProducto,
    Concepto: this.concepto,
    Precio: this.precio ,
    Importe: (this.cantidad * this.precio) ,
    Total: (this.cantidad * this.precio) ,
    Estado: "ACTIVA",
    Responsable: this.responsable,
    }

    this.saveBoleta(newBoleta);
    this.validateTransporte(codigoProveedor, maniobrasData);
  }

  addTransporte(codigoTransportista: string, proveedor: string, maniobrasData: any) {

    console.log(codigoTransportista);


    const newTransporte: Transporte = {

      TipoDoc: "TRANSPORTE",
      Fecha: this.today.toString(),
      Folio: this.folio,
      FolioDeCompra: this.folioCompra,
      LineaTransportista: codigoTransportista,
      Proveedor: proveedor,
      NombreChofer: this.chofer,
      Peso: this.cantidad,
      Tarifa: this.tarifa ,
      Importe: (this.tarifa * this.cantidad) ,
      Descuento: this.descuento ,
      Total: (this.tarifa * this.cantidad)-this.descuento,
      Estado: "ACTIVA",
      Responsable: this.responsable
    }

    console.log(newTransporte);
    this.saveTransporte(newTransporte);
    this.addManiobras(maniobrasData, proveedor);
  }


  onSelected(id: any) {
    
    var item;

    this.apiListaProducto.getListaProductos().subscribe((desc: any)=> {
      if (Number(id) == 0) {
        this.descripcion = ['']
      }
      else {
        this.descripcion = desc.filter((codigo: any) => codigo.id === Number(id));
        for (item of this.descripcion) {
          this.concepto = item.descripcion;
          this.codigoProducto = item.codigo;
        }
      }
    })
  }

  getProveedorCode(id: any, maniobrasData: any) {
    var item;

    this.apiLista.getListaProveedores().subscribe((desc: any)=> {
      if (Number(id) == 0) {
        this.codigoProveedor = ''
      }
      else {
        this.proveedorData = desc.filter((codigo: any) => codigo.id === Number(id));
        for (item of this.proveedorData) {
          this.codigoProveedor = item.codigo;
        }
        
        this.addBoleta(this.codigoProveedor, maniobrasData);

      }
    })
  }

  getTransportistaCode(id: any, proveedor: string, maniobrasData: any) {
    var item;

    this.apiLista.getListaTransportistas().subscribe((desc: any)=> {
      if (Number(id) == 0) {
        this.codigoTransportista = ''
      }
      else {
        this.transportistaData = desc.filter((codigo: any) => codigo.id === Number(id));
        for (item of this.transportistaData) {
          this.codigoTransportista = item.codigo;
        }
        this.addTransporte(this.codigoTransportista, proveedor, maniobrasData);
      }
    })
  }

  openManiobrasDialog() {
    const newDialogManiobra = this.dialogManiobra.open(ManiobrasformComponent, {
      width: '300'
    });
  
    newDialogManiobra.afterClosed().subscribe(result => {
      this.maniobrasData = result;

      
        this.getProveedorCode(this.proveedor, this.maniobrasData);
      

     

    })
  }

  addManiobras(maniobrasData: any, proveedor: string) {

    if (maniobrasData == undefined) {
     
    }

    else {

   

    var maniobra: string;
    var tar: number = 0;

   // maniobra = this.maniobrasData[0]
  
   maniobra = maniobrasData[0];
   
  
      if (maniobrasData[0] != 'SIN MANIOBRAS') {
          this.apiManiobrasCatalogos.getTarifa(this.codigoProducto).subscribe((res: any)=> {
            this.tarifaManiobra = res.filter((x: any) => x.codigo === (this.codigoProducto))
            for (let t of this.tarifaManiobra) {
              if (maniobra === 'CARGA') {
                tar = t.precioCarga
              }
              else if (maniobra === 'DESCARGA') {
                tar = t.precioDescarga
              }
              else if (maniobra === 'CARGA Y DESCARGA') {
                tar = t.precioCargaDescarga
              }
            }

            this.addFirstManiobra(this.codigoProducto,this.cantidad, this.concepto,tar,this.cantidad * tar, this.cantidad * tar, proveedor);  
          })
        }

      }
      
      }
  
      addFirstManiobra(qCodigo: string, qCantidad: number, qConcepto: string, qTarifa: number, qMonto: number, qTotal: number, proveedor: string) {

        const nuevaManiobra: Maniobra = {
          TipoDoc: "MANIOBRAS",
          Fecha: this.today.toString(),
          Folio: this.folioManiobra,
          cliente: proveedor,
          tipodenota: "E-BOLETA",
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
          bultos: 0,
          responsable: this.responsable,
        };
      
       
       this.saveManiobra(nuevaManiobra);

      }

      saveManiobra(nuevaManiobra: any) {
        this.apiManiobras.addManiobra(nuevaManiobra).subscribe(response => {
          if(response.exito === 1) {
              window.alert("Maniobra registrada");
            }
          else if (response.exito === 0) {
              window.alert("Ocurrió un error, contacta soporte")}
      })
      }

      saveBoleta(nuevaBoleta: EBoleta) {
        this.apiBoleta.addEBoleta(nuevaBoleta).subscribe(response => {
          if(response.exito === 1) {
              window.alert("Boleta registrada");
          }
        else if (response.exito === 0) {
            window.alert("Ocurrió un error, contacta soporte")}
    })
      }

      saveTransporte(nuevoTransporte: Transporte) {
        this.apiTransporte.addTransporte(nuevoTransporte).subscribe(response => {
          if(response.exito === 1) {
            window.alert("Transporte registrado")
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
