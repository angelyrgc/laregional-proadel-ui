import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ApiGeneralDataService } from '../services/api-general-data.service';

@Component({
    selector: 'app-listaproveedor',
    templateUrl: './listaproveedor.component.html',
    styleUrls: ['./listaproveedor.component.scss'],
    standalone: false
})
export class ListaproveedorComponent implements OnInit {

  clientes: any;
  nombreCliente: any;
  codigoCliente!: string;
  nombre!: string;
  clientecodigo!: string;
  limite!: string;
  saldoActual!: number;

  selectedCodigo: any = {
    id: 0, codigo: ''
  }

  @Output() clienteEvent = new EventEmitter<{clientecodigo: string, nombre: string, limite: string, saldoActual: number}>();

  constructor(
    private apiListaProveedor: ApiGeneralDataService
  ) { }

  ngOnInit(): void {
    this.getListaClientes();
    this.onSelected(this.selectedCodigo.id);
  }

  getListaClientes() {
    this.apiListaProveedor.getListaProveedores().subscribe((data: any)=> {
      this.clientes = data;
      console.log(this.clientes);
  })
}

onSelected(id: any) {
    
  this.apiListaProveedor.getListaProveedores().subscribe((desc: any)=> {
    console.log(this.selectedCodigo);
    if (Number(this.selectedCodigo.id) === 0) {
      this.nombreCliente = [' ']
    }
    else {
      this.nombreCliente = desc.filter((codigo: any) => codigo.id === Number(this.selectedCodigo.id));
      this.getClienteInfo();
      this.clienteHander();


    }
    
  })
}

getClienteInfo() {
  for (let cliente of this.nombreCliente) {
    this.codigoCliente = cliente.codigo;
    this.nombre = cliente.nombre;
    this.limite = cliente.limiteDeCredito;
    this.saldoActual = cliente.saldoTotal;
  }
}

clienteHander() {
  this.clienteEvent.emit({clientecodigo: this.codigoCliente, nombre: this.nombre, limite: this.limite, saldoActual: this.saldoActual});
}

}



