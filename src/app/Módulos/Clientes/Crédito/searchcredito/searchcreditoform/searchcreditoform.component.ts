import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BultosComponent } from 'src/app/bultos/bultos.component';
import { ApiComprasService } from 'src/app/services/api-compras.service';
import { ApiContadoService } from 'src/app/services/api-contado.service';
import { ApiCreditoService } from 'src/app/services/api-credito.service';
import { ApiDevVentaService } from 'src/app/services/api-dev-venta.service';
import { ApiManiobrasService } from 'src/app/services/api-maniobras.service';
import { ApiMovimientosCreditoService } from 'src/app/services/api-movimientos-credito.service';
import { PrintCreditoService } from 'src/app/services/print-credito.service';
import { TipoNotaService } from 'src/app/services/tipo-nota.service';
import { DeletecreditoComponent } from '../../deletecredito/deletecredito.component';
import { SearchcreditoComponent } from '../searchcredito.component';
import { ApiInsumosCreditoService } from 'src/app/services/api-insumos-credito.service';
import { ApiDevPersonalService } from 'src/app/services/api-dev-personal.service';
import { ApiDevInsumoService } from 'src/app/services/api-dev-insumo.service';
import { ApiPDPAlmacenService } from 'src/app/services/api-pdpalmacen.service';
import { ApiPDPProductorService } from 'src/app/services/api-pdpproductor.service';
import { ApiComisionesService } from 'src/app/services/api-comisiones.service';
import { ApiInsumosContadoService } from 'src/app/services/api-insumos-contado.service';
import { DataserviceService } from 'src/app/services/dataservice.service';



@Component({
    selector: 'app-searchcreditoform',
    templateUrl: './searchcreditoform.component.html',
    styleUrls: ['./searchcreditoform.component.scss'],
    standalone: false
})
export class SearchcreditoformComponent implements OnInit {

  @Input() data: any;

  folio!: number;
  row1: any = [' '];
  row2: any = [' '];
  row3: any = [' '];
  row4: any = [' '];
  row5: any = [' '];
  row6: any = [' '];
  

  constructor(
    public dialogSearch: MatDialog,
    private apiMovimientosCredito: ApiMovimientosCreditoService,
    private apiCredito: ApiCreditoService,
    private _route: Router,
    public snackBar: MatSnackBar,
    private apiManiobras: ApiManiobrasService,
    private dialogBulto: MatDialog,
    private printCredito: PrintCreditoService,
    private tipoNota: TipoNotaService,
    private apiContado: ApiContadoService,
    private apiDevVenta: ApiDevVentaService,
    private apiCompras: ApiComprasService,
    private apiInsumoCredito : ApiInsumosCreditoService,
    private apiDevPersonal: ApiDevPersonalService,
    private apiDevInsumo: ApiDevInsumoService,
    private apiPDPAlmacen: ApiPDPAlmacenService,
    private apiPDPProductor: ApiPDPProductorService,
    private apiComisiones: ApiComisionesService,
    private apiInsumoContado: ApiInsumosContadoService,
    private dataSearch: DataserviceService
    


  ) { }

 // nota = this.tipoNota.tipoNota;
  person!: string;
  nota!: any;
  modulo!: any;
  bancos: boolean = false;
  banco!: any;
  formaPago!: any;
  cancelAccess: boolean = false;

  isLoading!: boolean;
  
  responsable = localStorage.getItem('usuario')!;

  ngOnInit(): void {

   
    
    this.nota = this.dataSearch.dato;
    this.folio = this.nota.folio;
    this.modulo = this.nota.title;
    this.person = this.nota.person;
    this.bancos = this.nota.bancos;
    this.cancelAccess = this.nota.cancelAccess;
   
    this.arrangeData(this.nota.datos);

  }



   

    openDeleteDialog() {
      const dialogDeleteCredito = this.dialogSearch.open(DeletecreditoComponent, {
        width: '300',
        data: { tipoNota: this.cancelAccess }
      });
      dialogDeleteCredito.afterClosed().subscribe(result => {
        console.log(result);
        if (result === 1) {
        this.deleteManiobra();
       this.deleteNota();
        

        }
        else if (result === 2) {
          window.alert("El código de cancelación es incorrecto");
        }
      })
    }

    arrangeData(data: any) {
      
      var length = data.length;
      
      
      switch(length) {
        case(1): {

          this.row1 = [ data[0]];
          console.log(this.row1);
          
          break;
        }
        case(2): {
          this.row1 = [ data[0]];
          this.row2 = [data[1]];
          console.log(this.row1.cliente);
          console.log(this.row2);
          break;
        }
        case(3): {
          this.row1 = [data[0]];
          this.row2 = [data[1]];
          this.row3 = [data[2]];
          break;
        }
        case(4): {
          this.row1 = [data[0]];
          this.row2 = [data[1]];
          this.row3 = [data[2]];
          this.row4 = [data[3]];
          break;
        }
        case(5): {
          this.row1 = [data[0]];
          this.row2 = [data[1]];
          this.row3 = [data[2]];
          this.row4 = [data[3]];
          this.row5 = [data[4]];
          break;
        }
        case(6): {
          this.row1 = [data[0]];
          this.row2 = [data[1]];
          this.row3 = [data[2]];
          this.row4 = [data[3]];
          this.row5 = [data[4]];
          this.row6 = [data[5]];
          break;
        }
      }


    }

    volver() {
      switch(this.nota.title) {
        case "CRÉDITO": {
          this._route.navigate(['/credito'])
          break;
        }
        case "CONTADO": {
          this._route.navigate(['/contado'])
          break;
        }
        case "DEV.VENTA": {
          this._route.navigate(['/devventa'])
          break;
        }
        case "COMPRAS": {
          this._route.navigate(['/compras'])
          break;
        }

        case "INSUMO A CRÉDITO": {
          this._route.navigate(['/insumocredito'])
          break;
        }

        case "INSUMO A CONTADO": {
          this._route.navigate(['/insumocontado'])
          break;
        }

        case "DEV.PERSONAL": {
          this._route.navigate(['/devpersonal'])
          break;
        }

        case "DEV.INSUMO": {
          this._route.navigate(['/devinsumo'])
          break;
        }

        case "ENTRADA ALMACÉN": {
          this._route.navigate(['/pagoprodalmacen'])
          break;
        }

        case "PAGO CON PRODUCTO": {
          this._route.navigate(['/pagoprodproductor'])
          break;
        }

        case "COMISIONES": {
          this._route.navigate(['/comisiones'])
          break;
        }



      } 
      
    }
    
    deleteNota() {

      this.isLoading = true;
      setTimeout(() => {
        if (this.nota.title === "CRÉDITO") {
          
          this.apiCredito.modifyCredito(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota de crédito eliminada");
              this.volver();
              this.isLoading = false;
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
            
          })
        }
  
        else if (this.nota.title === "CONTADO") {
          this.apiContado.modifyContado(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota de contado eliminada");
              this.isLoading = false;
              this.volver();
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
  
        else if (this.nota.title === "DEV.VENTA") {
          this.apiDevVenta.modifyDevVenta(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota de devolución eliminada");
              this.volver();
              this.isLoading = false;
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
  
        else if (this.nota.title === "COMPRAS") {
          this.apiCompras.modifyCompras(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota de compra eliminada");
              this.isLoading = false;
              this.volver();
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
  
        else if (this.nota.title === "INSUMO A CRÉDITO") {
          this.apiInsumoCredito.modifyCredito(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
             
              window.alert("Nota eliminada");
              this.isLoading = false;
              this.volver();
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
  
        else if (this.nota.title === "INSUMO A CONTADO") {
          this.apiInsumoContado.modifyCredito(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota eliminada");
              this.isLoading = false;
              this.volver();
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
  
        else if (this.nota.title === "DEV.PERSONAL") {
          this.apiDevPersonal.modifyCredito(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota eliminada");
              this.isLoading = false;
              this.volver();
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
  
        else if (this.nota.title === "DEV.INSUMO") {
          this.apiDevInsumo.modifyCredito(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota eliminada");
              this.isLoading = false;
              this.volver();
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
  
        else if (this.nota.title === "COMISIONES") {
          this.apiComisiones.modifyCobranza(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota eliminada");
              this.isLoading = false;
              this.volver();
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
  
        else if (this.nota.title === "ENTRADA ALMACÉN") {
          this.apiPDPAlmacen.modifyCredito(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota eliminada");
              this.isLoading = false;
              this.volver();
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
  
        else if (this.nota.title === "PAGO CON PRODUCTO") {
          this.apiPDPProductor.modifyCredito(this.nota.folio, this.responsable).subscribe(res => {
            if (res.exito === 1) {
              window.alert("Nota eliminada");
              this.isLoading = false;
              this.volver();
            }
            else {
              window.alert("Este Folio no existe");
              this.isLoading = false;
              this.volver();
            }
          })
        }
        

      }, 500);
  
      
    }

    deleteManiobra() {
      
      this.apiManiobras.modifyManiobra(this.nota.folio, this.nota.title).subscribe(r => {
        if (r.exito === 1) {
          window.alert("Maniobra eliminada")
        }
        else {
          window.alert("Ocurrió un error")
        }
      })

      this.deleteNota();
    }

    openBultosDialog() {
      const newDialogBultos = this.dialogBulto.open(BultosComponent, {
        width: '300'
      });
    
      newDialogBultos.afterClosed().subscribe(result => {
        var bultos = result;
        if (bultos != undefined) {
          this.sendData(bultos);
        this.print();    
        }
      })
    }

    sendData(bultos: number) {

      for (let data of this.row1) {
        
        var clienteCodigo = data.cliente
        var nombre = data.nombre
        var fecha = data.fecha
        var Folio = data.folio
        var tot = data.total

      }

      const rows = [this.row1, this.row2, this.row3, this.row4, this.row5, this.row6]
      const fila = []

      for (let i = 0; i < rows.length; i++) {
        for (let data of rows[i]) {
          var cantidad = data.cantidad
          var codigo = data.codigo
          var concepto = data.concepto
          var precio = data.precio
          var importe = data.importe
        }

        let info = [cantidad, codigo, concepto, precio, importe]
        fila.push(info);
        console.log(fila);
      }
      
      let generalData = [clienteCodigo, nombre, Folio, bultos, fecha]
      let row0 = fila[0]
      let row1 = fila[1]
      let row2 = fila[2]
      let row3 = fila[3]
      let row4 = fila[4]
      let row5 = fila[5]

      let total = tot
     
       this.printCredito.generalData = generalData;
       this.printCredito.total = total;
     
     if(row0[0] != undefined) {this.printCredito.row0 = row0} else {this.printCredito.row0 = ['','','','','']}
     if(row1[0]!= undefined) {this.printCredito.row1 = row1} else {this.printCredito.row1 = ['','','','','']}
     if(row2[0]!= undefined) {this.printCredito.row2 = row2} else {this.printCredito.row2 = ['','','','','']}
     if(row3[0]!= undefined) {this.printCredito.row3 = row3} else {this.printCredito.row3 = ['','','','','']}
     if(row4[0]!= undefined) {this.printCredito.row4 = row4} else {this.printCredito.row4 = ['','','','','']}
     if(row5[0]!= undefined) {this.printCredito.row5 = row5} else {this.printCredito.row5 = ['','','','','']}

     
     }

     print() {
      console.log(this.nota.title);
      if (this.nota.title === "CRÉDITO") {
        this._route.navigate(['/imprimircredito'])
      } else if (this.nota.title === "CONTADO") {
        this._route.navigate(['/imprimircontado']);
      }
     }


  

}



