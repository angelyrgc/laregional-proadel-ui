import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SearchcreditoComponent } from 'src/app/Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { Rentas } from 'src/app/models/rentas';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiRentasService } from 'src/app/services/api-rentas.service';
import { DataserviceService } from 'src/app/services/dataservice.service';
import { TipoNotaService } from 'src/app/services/tipo-nota.service';

@Component({
    selector: 'app-rentas',
    templateUrl: './rentas.component.html',
    styleUrls: ['./rentas.component.scss'],
    standalone: false
})
export class RentasComponent implements OnInit {

  bancos!: any;
  banco!: any;
  nombreBanco!: any;
  montoAbono!: number;
  folio!: number;
  today!: any;
  formaPago!: any;
  conceptoDiverso: string = '';
  propiedad!: any;
  isLoading!: boolean;
  data!: any;
  fechaMaxima!: any;

  constructor(
    private apiServices: ApiGeneralDataService,
    private apiRentas: ApiRentasService,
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
    this.apiServices.getFolio('/RENTAS').subscribe((data:any)=> {
      this.folio = data + 1;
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


  getBancos() {
    this.apiServices.getListaBancos().subscribe((data: any)=> {
      this.bancos = data;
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


  lastFolio() {
    this.isLoading = true;
    setTimeout(() => {
      this.apiServices.getFolio("/RENTAS").subscribe((a:any) => {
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
    else if (this.propiedad === 0 || this.propiedad === undefined || this.propiedad === '' || this.propiedad === null) {
      window.alert("Selecciona una propiedad")
    }
    else {
      this.createCobranza();
    }
    

  }

  createCobranza() {

  
    var bank;
    for (let b of this.nombreBanco) {
      bank = b.codigo;
    }




    const newRentas : Rentas = {
      TipoDoc: "RENTAS",
      Fecha: this.today.toString(),
      Folio: this.folio,
      Propiedad: this.propiedad,
      Importe: this.montoAbono,
      Banco: bank,
      FormaDePago: this.formaPago,
      ConceptoDiverso: this.conceptoDiverso,
      Estado: "ACTIVA",
      Responsable: this.responsable,
    }
    
    this.savePagoPrestamo(newRentas);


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
  
      this.apiRentas.findRentas().subscribe((desc: any)=> {
        this.data = desc.filter((x: any)=> x.folio === Number(folio));
        if (this.data.length === 0 && folio != undefined) {
          window.alert("Este folio no existe");
          this.isLoading = false;
        }
        else {
  

          this.searchData.dato = {
            title: 'RENTAS',
            datos: this.data,
            folio: result,
            person: 'PROPIEDAD / CLIENTE',
    
          }  

          this._route.navigate(['/buscarnotarentas']);
       
     this.isLoading = false;
    }
    })
  }
  })
}


  savePagoPrestamo(newRentas: Rentas) {
    this.apiRentas.addRentas(newRentas).subscribe((response)=>{
      if(response.exito === 1) {
        window.alert("Nota registrada")
      }
    else if (response.exito === 0) {
        window.alert("Ocurrió un error, contacta soporte")}
    })
  }

  
  canExit() {
    if (this.propiedad || this.banco || this.montoAbono || this.formaPago || this.conceptoDiverso) {
      return confirm("La información de la página se perderá, asegurate de guardar la información antes de salir");
    }else {
      return true;
    }
  }


}
