import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SearchcreditoComponent } from 'src/app/Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { PagoTransporte } from 'src/app/models/pagotransporte';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiPagoTransporteService } from 'src/app/services/api-pago-transporte.service';
import { DataserviceService } from 'src/app/services/dataservice.service';
import { TipoNotaService } from 'src/app/services/tipo-nota.service';

@Component({
    selector: 'app-pagotransporte',
    templateUrl: './pagotransporte.component.html',
    styleUrls: ['./pagotransporte.component.scss'],
    standalone: false
})
export class PagotransporteComponent implements OnInit {

  transportistas!: any;
  transportista!: any;
  nombreTransportista!: any;
  bancos!: any;
  banco!: any;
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
    private apiPagoTransporte: ApiPagoTransporteService,
    private snackBar: MatSnackBar,
    private tipoNota: TipoNotaService,
    private _route: Router,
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
      this.getTransportistas();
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
    this.apiServices.getFolio('/PAGOTRANSPORTE').subscribe((data:any)=> {
      this.folio = data + 1;
    })
  }

  getBancos() {
    this.apiServices.getListaBancos().subscribe((data: any)=> {
      this.bancos = data;
  })
  }

  getTransportistas() {
    this.apiServices.getListaTransportistas().subscribe((data: any)=> {
      this.transportistas = data;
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

  onSelectedTransporte(id: any) {
    
    this.apiServices.getListaTransportistas().subscribe((desc: any)=> {
      
      if (Number(this.transportista) === 0) {
        this.nombreTransportista = ''
      }
      else {
        this.nombreTransportista = desc.filter((codigo: any) => codigo.id === Number(this.transportista));
        
      }
    })

}
 

lastFolio() {
  this.isLoading = true;
  setTimeout(() => {
    this.apiServices.getFolio("/PAGOTRANSPORTE").subscribe((a:any) => {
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
    else if (this.transportista === 0 || this.transportista === undefined || this.transportista === '' || this.transportista === null) {
      window.alert("Selecciona un transportista")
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

    for (let c of this.nombreTransportista) {
      client = c.codigo;
    }


    const newPagoTransporte : PagoTransporte = {
      TipoDoc: "PAGO DE TRANSPORTE",
      Fecha: this.today.toString(),
      Folio: this.folio,
      LineaTransportista: client,
      Importe: this.montoAbono,
      Banco: bank,
      FormaDePago: this.formaPago,
      ConceptoDiverso: this.conceptoDiverso,
      Estado: "ACTIVA",
      Responsable: this.responsable,
    }
    
    this.savePagoPrestamo(newPagoTransporte);


  }

  savePagoPrestamo(newPagoTransporte: PagoTransporte) {
    this.apiPagoTransporte.addPagoTransporte(newPagoTransporte).subscribe((response)=>{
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
  
      this.apiPagoTransporte.findPagoTransporte().subscribe((desc: any)=> {
        this.data = desc.filter((x: any)=> x.folio === Number(folio));
        if (this.data.length === 0 && folio != undefined) {
          window.alert("Este folio no existe");
          this.isLoading = false;
        }
        else {
  

          this.searchData.dato = {
            title: 'PAGO DE TRANSPORTE',
            datos: this.data,
            folio: result,
            person: 'LÍNEA TRANSPORTISTA',
    
          }  

          this._route.navigate(['/buscarnotarentas']);
       
     this.isLoading = false;
    }
    })
  }
  })
}

  canExit() {
    if (this.transportista || this.banco || this.montoAbono || this.formaPago || this.conceptoDiverso) {
      return confirm("La información de la página se perderá, asegurate de guardar la información antes de salir");
    }else {
      return true;
    }
  }



}
