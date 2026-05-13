import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SearchcreditoComponent } from 'src/app/Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { Gasto } from 'src/app/models/gasto';
import { ApiGastoService } from 'src/app/services/api-gasto.service';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { DataserviceService } from 'src/app/services/dataservice.service';
import { TipoNotaService } from 'src/app/services/tipo-nota.service';

@Component({
    selector: 'app-gasto',
    templateUrl: './gasto.component.html',
    styleUrls: ['./gasto.component.scss'],
    standalone: false
})
export class GastoComponent implements OnInit {

  gastos!:any;
  gasto!:any;
  nombreGasto!:any;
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
    private apiGastos: ApiGastoService,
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
      this.getGastos();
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
    this.apiServices.getFolio('/GASTOS').subscribe((data:any)=> {
      this.folio = data + 1;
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


  getBancos() {
    this.apiServices.getListaBancos().subscribe((data: any)=> {
      this.bancos = data;
  })
  }

  getGastos() {
    this.apiServices.getListaGastos().subscribe((data: any)=> {
      this.gastos = data;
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

  onSelectedGastos(id: any) {
    
    this.apiServices.getListaGastos().subscribe((desc: any)=> {
      
      if (Number(this.gasto) === 0) {
        this.nombreGasto = ''
      }
      else {
        this.nombreGasto = desc.filter((codigo: any) => codigo.id === Number(this.gasto));
        
      }
    })

  }


  lastFolio() {

    this.isLoading = true;
    setTimeout(() => {this.apiServices.getFolio("/GASTOS").subscribe((a:any) => {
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
    else if (this.gasto === 0 || this.gasto === undefined || this.gasto === '' || this.gasto === null) {
      window.alert("Selecciona un gasto")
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

    for (let c of this.nombreGasto) {
      client = c.codigo;
    }



    const newGasto : Gasto = {
      TipoDoc: "GASTOS",
      Fecha: this.today.toString(),
      Folio: this.folio,
      Destino: client,
      Importe: this.montoAbono,
      RetiradoDe: bank,
      FormaDePago: this.formaPago,
      ConceptoDiverso: this.conceptoDiverso,
      Estado: "ACTIVA",
      Responsable: this.responsable,
      Categoria: ''
    }
    
   this.savePagoPrestamo(newGasto);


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
  
      this.apiGastos.findGasto().subscribe((desc: any)=> {
        this.data = desc.filter((x: any)=> x.folio === Number(folio));
        if (this.data.length === 0 && folio != undefined) {
          window.alert("Este folio no existe");
          this.isLoading = false;
        }
        else {
  

          this.searchData.dato = {
            title: 'GASTOS',
            datos: this.data,
            folio: result,
            person: 'DESTINO',
    
          }  

          this._route.navigate(['/buscarnotarentas']);
       
     this.isLoading = false;
    }
    })
  }
  })
}

  savePagoPrestamo(newGasto: Gasto) {
    this.apiGastos.addGasto(newGasto).subscribe((response)=>{
      if(response.exito === 1) {
        window.alert("Nota registrada")
      }
    else if (response.exito === 0) {
        window.alert("Ocurrió un error, contacta soporte")}
    })
  }

  canExit() {
    if (this.gasto || this.banco || this.montoAbono || this.formaPago || this.conceptoDiverso) {
      return confirm("Existen cambios sin guardar, ¿quieres continuar sin guardar los cambios?");
    }else {
      return true;
    }
  }


}
