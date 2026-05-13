import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SearchcreditoComponent } from 'src/app/Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { Transferencias } from 'src/app/models/transferencias';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiPorAplicarService } from 'src/app/services/api-por-aplicar.service';
import { ApiTransferenciasService } from 'src/app/services/api-transferencias.service';
import { DataserviceService } from 'src/app/services/dataservice.service';

@Component({
    selector: 'app-poraplicar',
    templateUrl: './poraplicar.component.html',
    styleUrls: ['./poraplicar.component.scss'],
    standalone: false
})
export class PoraplicarComponent {

  bancos!: any;
  bancoOrigen!: any;
  bancoDestino!: any;
  nombreBancoOrigen!: any;
  nombreBancoDestino!: any;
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
    private apiTransferencias: ApiPorAplicarService,
    private snackBar: MatSnackBar,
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
    this.apiServices.getFolio('/PORAPLICAR').subscribe((data:any)=> {
      this.folio = data + 1;
    })
  }

  getBancos() {
    this.apiServices.getListaBancos().subscribe((data: any)=> {
      this.bancos = data;
  })
  }


  
  onSelectedBancoDestino(id: any) {
    
    this.apiServices.getListaBancos().subscribe((desc: any)=> {
      
      if (Number(this.bancoDestino) === 0) {
        this.nombreBancoDestino = ''
      }
      else {
        this.nombreBancoDestino = desc.filter((codigo: any) => codigo.id === Number(this.bancoDestino));
        
      }
    })

  }

  lastFolio() {
    this.isLoading = true;
    
      this.apiServices.getFolio("/PORAPLICAR").subscribe((a:any) => {
        var lastFolio = a;
        this.validateCobranza(lastFolio)
     
    })

   
  }


  validateCobranza(lastFolio: any) {

    if (this.folio === lastFolio) {
      window.alert("Este folio ya existe")
      this.isLoading = false;
    }

   else if (this.formaPago === 0 || this.formaPago === undefined || this.formaPago === '0') {
      window.alert("Selecciona una forma de pago")
      this.isLoading = false;
    }
   

    else if (this.bancoDestino === 0 || this.bancoDestino === undefined || this.bancoDestino === '' || this.bancoDestino === null) {
      window.alert("Selecciona un banco de destino" )
      this.isLoading = false;
    }
    else if (this.montoAbono === 0 || this.montoAbono === undefined || this.montoAbono === null) {
      window.alert("Ingresa el monto de abono")
      this.isLoading = false;
    }

    else {
      this.createCobranza();
    }
    

  }

  createCobranza() {

    
    var bankO, bankD;

    for (let bd of this.nombreBancoDestino) {
      bankD = bd.codigo;
    }



    const newTransferencia : Transferencias = {
      TipoDoc: "POR APLICAR",
      Fecha: this.today.toString(),
      Folio: this.folio,
      BancoDestino: bankD,
      BancoOrigen: 'POR APLICAR',
      Importe: this.montoAbono,
      FormaDePago: this.formaPago,
      ConceptoDiverso: this.conceptoDiverso,
      Estado: "ACTIVA",
      Responsable: this.responsable,

    }
    
   this.savePagoPrestamo(newTransferencia);


  }

  savePagoPrestamo(newTransferencia: Transferencias) {
    this.apiTransferencias.addTransferencias(newTransferencia).subscribe((response)=>{
      if(response.exito === 1) {
        window.alert("Nota registrada");
        this.isLoading = false;
      }
    else if (response.exito === 0) {
        window.alert("Ocurrió un error, contacta soporte")
        this.isLoading = false;
      }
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
  
      this.apiTransferencias.findTransferencias().subscribe((desc: any)=> {
        this.data = desc.filter((x: any)=> x.folio === Number(folio));
        if (this.data.length === 0 && folio != undefined) {
          window.alert("Este folio no existe");
          this.isLoading = false;
        }
        else {

          this.searchData.dato = {
            title: 'POR APLICAR',
            datos: this.data,
            folio: result,
    
          }  

          this._route.navigate(['/buscarnotaporaplicar']);
       
     this.isLoading = false;
    }
    })
  }
  })
}

  canExit() {
    if (this.bancoOrigen || this.bancoDestino || this.montoAbono || this.formaPago || this.conceptoDiverso) {
      return confirm("La información de la página se perderá, asegurate de guardar la información antes de salir");
    }else {
      return true;
    }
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

}
