


import { MenuItem } from '../models/menuItem';
import { Component, Inject, OnInit } from '@angular/core';
import { MenuOption } from '../models/menuItem';
import { Title } from '@angular/platform-browser';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

interface SubOptionsType {
  [key: string]: string[];
}

interface SubRoutesType {
  [key: string]: string[];
}

@Component({
    selector: 'app-side-bar',
    templateUrl: './side-bar.component.html',
    styleUrls: ['./side-bar.component.scss'],
    standalone: false
})




export class SideBarComponent implements OnInit{
  
  selectedOptionIndex!: number;
  selectedSubOptionIndex!: number;
  activeSubOptions: { [key: string]: boolean; } = {};

  

  icons = [
    'fa-solid fa-house', 'fa-solid fa-table', 'fa-solid fa-user', 'fa-solid fa-users', 
    'fa-solid fa-seedling', 'fa-solid fa-money-bill-transfer', 'fa-solid fa-arrows-rotate','fa-solid fa-file-excel', 'fa-solid fa-chart-simple', 
    'fa-solid fa-gear'
  ];

  subIcons = [
    [],
    ['fa-solid fa-user', 'fa-solid fa-wheat-awn','fa-solid fa-tractor', 'fa-solid fa-sun-plant-wilt','fa-solid fa-seedling', 'fa-solid fa-building-columns', 'fa-solid fa-money-bills', 'fa-solid fa-truck-arrow-right', 'fa-solid fa-money-bill-wheat'],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    []
  ]
  
  titles = [
    'Hola!', 'Catálogos & Saldos', 'Módulo de Clientes', 'Módulo de Proveedores',
    'Módulo de Productores', 'Módulo de Bancos', 'Módulo de Utilerias','Carga Masiva', 'Reportes',
    'Configuración'
  ];

  activeOptionIndex = this.titles.indexOf('Hola!');
 



  
  options = [
    [], 
    ['Clientes', 'Productos', 'Proveedores', 'Productores', 'Insumos', 'Bancos', 'Gastos', 'Transportistas', 'Prestatarios'], 
    ['Crédito', 'Contado', 'Dev. Venta'],
    ['Compras', 'E-Boleta'],
    ['Almácenes', 'Cargos', 'Abonos'],
    ['Dépositos', 'Retiros', 'Transferencias'],
    ['Procesos', /*'Entrega Bultos','Dev.Bultos'*/],
    ['Logística','Bancos', 'Productores', 'Abono de Producto'],
    ['Clientes', 'Productos', 'Insumos', 'Proveedores', 'Productores', 'Temporada Productores', 'Bancos', 'Gastos', 'Prestatarios', 'Transportistas', 'Utilidad de Producto', 'Concentrado de Gastos', 'Rentas', 'Cribas'],
    ['Cerrar Sesión', 'Corte'],
    []
  ];
  
  subOptions: SubOptionsType[] = [
    {},
    {},
    {},
    {},
    {
      'Almácenes': ['Entrada al Almacén', 'Dev.Personal'],
      'Cargos': ['Insumo a Crédito', 'Insumo a Contado', 'Préstamo Monetario', 'Criba', 'Comisiones'],
      'Abonos': ['Pago con Producto', 'Abono Monetario', 'Devolución de Insumo']
    },
    {
      'Dépositos': ['Cobranza', 'Rentas', 'Pago de Préstamos', 'Por Aplicar'],
      'Retiros': ['Pago a Proveedor', 'Gastos', 'Préstamos', 'Pago a Transporte', 'Por Abonar']
    },
    {},
    {},
    {},
    {},
    {}
  ];

  routes = [
    ['inicio'], 
    ['clientes', 'productos', 'proveedores', 'productores', 'insumos', 'bancos', 'gastos', 'transportistas', 'prestatarios'], 
    ['credito', 'contado', 'devventa'],
    ['compras', 'eboleta'],
    ['almacenes', 'cargos', 'abonos'],
    ['depositos', 'retiros', 'transferencias'],
    ['procesos',/*'entregabultos','devbultos'*/],
    ['cargamasiva','cargamasivabancos','cargamasivainsumoproductores','cargamasivaabonoproductores'],
    ['reportecliente', 'reporteproducto', 'reporteinsumo', 'reporteproveedor', 'reporteproductor', 'reportetemporada', 'reportebanco', 'reportegastos', 'reporteprestatario', 'reportetransportista', 'reporteutilidad', 'concentradogastos', 'reporterentas', 'reportecribas'],
    ['login', ''],
    ['']
  ];


  subRoutes: SubRoutesType[] = [
    {},  // Vacío, para 'Hola!'
    {},  // Vacío, para 'Catálogos & Saldos'
    {},  // Vacío, para 'Módulo de Clientes'
    {},  // Vacío, para 'Módulo de Proveedores'
    {
      'Almácenes': ['pagoprodalmacen', 'devpersonal'],
      'Cargos': ['insumocredito', 'insumocontado', 'prestamodinero', 'criba', 'comisiones'],
      'Abonos': ['pagoprodproductor', 'abonodinero', 'devinsumo']
    },  // Para 'Módulo de Productores'
    {
      'Dépositos': ['cobranza', 'rentas', 'pagoprestamos','poraplicar'],
      'Retiros': ['pagoproveedor', 'gasto', 'prestamos', 'pagotransporte', 'porabonar']
    },  // Para 'Módulo de Bancos'
    {},  // Vacío, para 'Módulo de Utilerias'
    {},
    {},  // Vacío, para 'Reportes'
    {},  // Vacío, para 'Configuración'
  ];


  constructor(private router: Router, private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    
    const activeOption = localStorage.getItem('activeOption');
    if (activeOption !== null) {
        this.activeOptionIndex = Number(activeOption);
    } else {
        this.activeOptionIndex = this.titles.indexOf('Hola!');
    }
}



  setActiveOption(index: number): void {
    this.selectedSubOptionIndex = 0;
    this.activeOptionIndex = index;
    localStorage.setItem('activeOption', index.toString());
  }


  isActiveOption(index: number): boolean {
    return this.activeOptionIndex === index;
  }

  toggleSubOption(option: string): void {
    for (let key in this.activeSubOptions) {
      if (this.activeSubOptions.hasOwnProperty(key)) {
        this.activeSubOptions[key] = false;
      }
    }
    this.activeSubOptions[option] = true;
  }
  
  isActiveSubOption(option: string): boolean {
    return this.activeSubOptions.hasOwnProperty(option) ? this.activeSubOptions[option] : false;
  }

  getOptionStyle(option: string): any {
    switch (option) {
        case 'Dépositos':
            return { 'background-color': '#4A7C59' };
        case 'Retiros':
            return { 'background-color': '#8C303A' };
        default:
            return {};
    }
}
}