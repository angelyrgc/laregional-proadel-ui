import { Component, EventEmitter, Output } from '@angular/core';
import { ApiListaClienteService } from '../services/api-lista-cliente.service';
import { ApiGeneralDataService } from '../services/api-general-data.service';
import { ApiProductorService } from '../services/api-productor.service';

@Component({
    selector: 'app-listaproductores',
    templateUrl: './listaproductores.component.html',
    styleUrls: ['./listaproductores.component.scss'],
    standalone: false
})
export class ListaproductoresComponent {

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
    private apiListaCliente: ApiProductorService
  ) { }

  ngOnInit(): void {
    this.getListaClientes();
    this.nombreCliente = [''];
    this.onSelected(this.selectedCodigo.id);
  }

  getListaClientes() {
    this.apiListaCliente.getListaProductores().subscribe((data: any)=> {
      this.clientes = data;

  })
}

onSelected(id: any) {
    
  this.apiListaCliente.getListaProductores().subscribe((desc: any)=> {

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
