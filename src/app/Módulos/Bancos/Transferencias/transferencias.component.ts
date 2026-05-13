import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Route, Router } from '@angular/router';
import { Transferencias } from 'src/app/models/transferencias';
import { ApiBancosService } from 'src/app/services/api-bancos.service';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiTransferenciasService } from 'src/app/services/api-transferencias.service';
import { SearchcreditoComponent } from '../../Clientes/Crédito/searchcredito/searchcredito.component';
import { DataserviceService } from 'src/app/services/dataservice.service';
import { DialogRef } from '@angular/cdk/dialog';
import { MatDialog } from '@angular/material/dialog';

@Component({
    selector: 'app-transferencias',
    templateUrl: './transferencias.component.html',
    styleUrls: ['./transferencias.component.scss'],
    standalone: false
})
export class TransferenciasComponent implements OnInit {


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
    private apiTransferencias: ApiTransferenciasService,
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
    this.apiServices.getFolio('/TRANSFERENCIAS').subscribe((data:any)=> {
      this.folio = data + 1;
    })
  }

  getBancos() {
    this.apiServices.getListaBancos().subscribe((data: any)=> {
      this.bancos = data;
  })
  }


  onSelectedBancoOrigen(id: any) {
    
    this.apiServices.getListaBancos().subscribe((desc: any)=> {
      
      if (Number(this.bancoOrigen) === 0) {
        this.nombreBancoOrigen = ''
      }
      else {
        this.nombreBancoOrigen = desc.filter((codigo: any) => codigo.id === Number(this.bancoOrigen));
        
      }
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
    setTimeout(() => {
      this.apiServices.getFolio("/TRANSFERENCIAS").subscribe((a:any) => {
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
    else if (this.bancoOrigen === 0 || this.bancoOrigen === undefined || this.bancoOrigen === '' || this.bancoOrigen === null) {
      window.alert("Selecciona un banco de origen" )
    }

    else if (this.bancoDestino === 0 || this.bancoDestino === undefined || this.bancoDestino === '' || this.bancoDestino === null) {
      window.alert("Selecciona un banco de destino" )
    }
    else if (this.montoAbono === 0 || this.montoAbono === undefined || this.montoAbono === null) {
      window.alert("Ingresa el monto de abono")
    }

    else {
      this.createCobranza();
    }
    

  }

  createCobranza() {

    
    var bankO, bankD;
    for (let bo of this.nombreBancoOrigen) {
      bankO = bo.codigo;
    }

    for (let bd of this.nombreBancoDestino) {
      bankD = bd.codigo;
    }



    const newTransferencia : Transferencias = {
      TipoDoc: "TRANSFERENCIA",
      Fecha: this.today.toString(),
      Folio: this.folio,
      BancoDestino: bankD,
      BancoOrigen: bankO,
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
  
      this.apiTransferencias.findTransferencias().subscribe((desc: any)=> {
        this.data = desc.filter((x: any)=> x.folio === Number(folio));
        if (this.data.length === 0 && folio != undefined) {
          window.alert("Este folio no existe");
          this.isLoading = false;
        }
        else {

          this.searchData.dato = {
            title: 'TRANSFERENCIAS',
            datos: this.data,
            folio: result,
    
          }  

          this._route.navigate(['/buscarnotatransferencia']);
       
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
