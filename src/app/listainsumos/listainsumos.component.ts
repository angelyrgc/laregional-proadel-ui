import { Component, EventEmitter, Output } from '@angular/core';
import { ApiInsumosService } from '../services/api-insumos.service';
import {ApiGeneralDataService} from '../services/api-general-data.service'

@Component({
    selector: 'app-listainsumos',
    templateUrl: './listainsumos.component.html',
    styleUrls: ['./listainsumos.component.scss'],
    standalone: false
})
export class ListainsumosComponent {

  codigos: any;
  descripcion: any;
  cantidad!: number;
  precio!: number;
  x!: number;
  price!: string;
  importe!: number;
  codigo!: string;
  concepto!: string;
  xCurrency!: string;
  precioCurrency!: string;
  isReadOnly = true;
  precioCarga!: number;
  precioDescarga!: number;
  precioCargaDescarga!: number;
  curr!: string;

  selectedCodigo: any = {
    id: 0, codigo: '', descripcion: ''}

  precioCodigo: any = {
    precio: ''
  }

  @Output() importeEvent = new EventEmitter<{total: number, cantidad: number, codigo: string, concepto: string, precio: number, importe: number, precioCarga: number, precioDescarga: number, precioCargaDescarga: number}>();


  constructor( private apiListaInsumo: ApiGeneralDataService
    
  ) { }

  ngOnInit(): void {
    
    this.getListaProducto();
    this.descripcion = [''];
    this.onSelected(this.selectedCodigo.id);
 //   this.getImporte();
 
    
  }

  formatAmount(event: Event) {
    
    const input = event.target as HTMLInputElement;
    if (input) {
      let value = input.value.replace(/\D/g, '');
      value = (Number(value) / 100).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });

      input.value = value;
      this.price = input.value;
      
      const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ""));
     this.precio = numericValue;
     this.x = numericValue;
     this.changeTotal();
     this.onImporteChange();
    }


  }


  
  getListaProducto() { //
    this.apiListaInsumo.getListaInsumos().subscribe((data: any)=> {
      this.codigos = data;
    })
  }

  onSelected(id: any) {
    
    this.apiListaInsumo.getListaInsumos().subscribe((desc: any)=> {
      if (Number(this.selectedCodigo.id) == 0) {
        this.descripcion = ['']
      }
      else {
        this.descripcion = desc.filter((codigo: any) => codigo.id === Number(this.selectedCodigo.id));
        this.getImporte();
        this.getPrecio();
        this.onImporteChange();

      }
      
    })
  }

  getImporte() {



    for (let item of this.descripcion) {
      this.x = item.precio;
      this.precio = item.precio;
      this.codigo = item.codigo;
      this.concepto = item.descripcion;
      this.precioCarga = item.precioCarga;
      this.precioDescarga = item.precioDescarga;
      this.precioCargaDescarga = item.precioCargaDescarga;
    
      this.curr = (Number(this.precio)).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });

      const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      
      });

      this.precioCurrency = formatter.format(this.precio);
      this.xCurrency = formatter.format(this.x);
      
      
    }

    this.getPrecio();
    this.changeTotal();
    this.onImporteChange();
  }

  getPrecio() {
    this.importe = this.precio * this.cantidad;
  }

  onImporteChange() {
    this.importeEvent.emit({total: this.importe, cantidad: this.cantidad, codigo: this.codigo, concepto: this.concepto, precio: this.precio, importe: this.importe, precioCarga: this.precioCarga, precioDescarga: this.precioDescarga, precioCargaDescarga: this.precioCargaDescarga});
  }

  changeTotal() {
    this.getPrecio();
    this.onImporteChange();
  }

  changeCodigo() {
    this.onImporteChange();
    this.getImporte();
    this.getPrecio();  
  }

  initialValue() {
    this.selectedCodigo.id = 0;
    this.onImporteChange();
  }

  priceChange() {
    this.isReadOnly = false;
  }
  
  block() {
    this.isReadOnly = true;
  }
  
}
