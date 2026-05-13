import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ClientesComponent } from './Catálogos/Clientes/clientes.component';
import { ProductosComponent } from './Catálogos/Productos/productos.component';
import { BancosComponent } from './Catálogos/Bancos/bancos.component';
import { TransportistasComponent } from './Catálogos/Transportistas/transportistas.component';
import { GastosComponent } from './Catálogos/Gastos/gastos.component';
import { PrestatariosComponent } from './Catálogos/Prestatarios/prestatarios.component';
import { CreditoComponent } from './Módulos/Clientes/Crédito/credito.component';
import { MovimientoscreditoComponent } from './Módulos/Clientes/Crédito/movimientoscredito/movimientoscredito.component';
import { ListaproductoComponent } from './listaproducto/listaproducto.component';
import { SearchcreditoformComponent } from './Módulos/Clientes/Crédito/searchcredito/searchcreditoform/searchcreditoform.component'
import { PrintformcreditoComponent } from './Módulos/Clientes/Crédito/printformcredito/printformcredito.component';
import { CatalogoManiobrasComponent } from './maniobrasform/catalogo-maniobras/catalogo-maniobras.component';
import { MovimientosManiobrasComponent } from './maniobrasform/movimientos-maniobras/movimientos-maniobras.component';
import { ProveedorComponent } from './Catálogos/Proveedores/proveedores.component';
import { ContadoComponent } from './Módulos/Clientes/Contado/contado.component';
import { MovimientoscontadoComponent } from './Módulos/Clientes/Contado/movimientoscontado/movimientoscontado.component';
import { PrintcontadoComponent } from './printcontado/printcontado.component';
import { DevventaComponent } from './Módulos/Clientes/Devoluciones/devventa.component';
import { EboletaComponent } from './Módulos/Proveedores/E-Boleta/eboleta.component';
import { ProcesosComponent } from './Módulos/Utilerias/Procesos/procesos.component';
import { CobranzaComponent } from './Módulos/Bancos/Dépositos/Cobranza/cobranza.component';
import { RentasComponent } from './Módulos/Bancos/Dépositos/Rentas/rentas.component';
import { PagoprestamosComponent } from './Módulos/Bancos/Dépositos/Pago de Préstamos/pagoprestamos.component';
import { PagoproveedoresComponent } from './Módulos/Bancos/Retiros/Pago a Proveedor/pagoproveedores.component';
import { GastoComponent } from './Módulos/Bancos/Retiros/Gastos/gasto.component';
import { PrestamosComponent } from './Módulos/Bancos/Retiros/Préstamos/prestamos.component';
import { PagotransporteComponent } from './Módulos/Bancos/Retiros/Pago a Transporte/pagotransporte.component';
import { TransferenciasComponent } from './Módulos/Bancos/Transferencias/transferencias.component';
import { MovimientosdevventaComponent } from './Módulos/Clientes/Devoluciones/movimientosdevventa/movimientosdevventa.component';
import { MovimientoscomprasComponent } from './Módulos/Proveedores/Compras/movimientoscompras/movimientoscompras.component';
import { MovimientoseboletaComponent } from './Módulos/Proveedores/E-Boleta/movimientoseboleta/movimientoseboleta.component';
import { MovimientostransportistasComponent } from './Módulos/Proveedores/E-Boleta/movimientostransportistas/movimientostransportistas.component';
import { MovimientosprocesosComponent } from './Módulos/Utilerias/Procesos/movimientosprocesos/movimientosprocesos.component';
import { MovimientoscobranzaComponent } from './Módulos/Bancos/Dépositos/Cobranza/movimientoscobranza/movimientoscobranza.component';
import { MovimientosrentasComponent } from './Módulos/Bancos/Dépositos/Rentas/movimientosrentas/movimientosrentas.component';
import { MovimientospagoprestamosComponent } from './Módulos/Bancos/Dépositos/Pago de Préstamos/movimientospagoprestamos/movimientospagoprestamos.component';
import { MovimientospagoproveedoresComponent } from './Módulos/Bancos/Retiros/Pago a Proveedor/movimientospagoproveedores/movimientospagoproveedores.component';
import { MovimientosgastosComponent } from './Módulos/Bancos/Retiros/Gastos/movimientosgastos/movimientosgastos.component';
import { MovimientosprestamosComponent } from './Módulos/Bancos/Retiros/Préstamos/movimientosprestamos/movimientosprestamos.component';
import { MovimientospagotransporteComponent } from './Módulos/Bancos/Retiros/Pago a Transporte/movimientospagotransporte/movimientospagotransporte.component';
import { MovimientostransferenciasComponent } from './Módulos/Bancos/Transferencias/movimientostransferencias/movimientostransferencias.component';
import { ComprasComponent } from './Módulos/Proveedores/Compras/compras.component';
import { SearchformComponent } from './Módulos/Proveedores/E-Boleta/searchform/searchform.component';
import { SearchcobranzaComponent } from './searchcobranza/searchcobranza.component';
import { SearchrentasComponent } from './searchrentas/searchrentas.component';
import { SearchtransferenciasComponent } from './searchtransferencias/searchtransferencias.component';
import { AuthGuard } from './security/auth.guard';
import { CanDeactivateGuard } from './security/candeactivate.guard';
import { PrintCobranzaComponent } from './printcobranza/printcobranza.component';
import { ReporteclienteComponent } from './Reportes/reportecliente/reportecliente.component';
import { ReportebancoComponent } from './Reportes/reportebanco/reportebanco.component';
import { ReporteproductoComponent } from './Reportes/reporteproducto/reporteproducto.component';
import { ReportegastosComponent } from './Reportes/reportegastos/reportegastos.component';
import { ReporteproveedorComponent } from './Reportes/reporteproveedor/reporteproveedor.component';
import { ReporteutilidadComponent } from './Reportes/reporteutilidad/reporteutilidad.component';
import { ReporteprestatarioComponent } from './Reportes/reporteprestatario/reporteprestatario.component';
import { ReportetransportistaComponent } from './Reportes/reportetransportista/reportetransportista.component';
import { ConcentradogastosComponent } from './Reportes/concentradogastos/concentradogastos.component';
import { ReportemaniobristasComponent } from './Reportes/reportemaniobristas/reportemaniobristas.component';
import { PrintprestamoComponent } from './printprestamo/printprestamo.component';
import { ReporterentasComponent } from './Reportes/reporterentas/reporterentas.component';
import { HomeComponent } from './home/home.component';
import { CatalogoproductoresComponent } from './Catálogos/Productores/catalogoproductores/catalogoproductores.component';
import { CatalogoinsumosComponent } from './Catálogos/Insumos/catalogoinsumos/catalogoinsumos.component';
import { InsumocreditoComponent } from './Módulos/Productores/Cargos/Insumo a Credito/insumocredito/insumocredito.component';
import { InsumocontadoComponent } from './Módulos/Productores/Cargos/Insumo a Contado/insumocontado/insumocontado.component';
import { PrestamosdineroComponent } from './Módulos/Productores/Cargos/Prestamo Monetario/prestamosdinero/prestamosdinero.component';
import { DevpersonalComponent } from './Módulos/Productores/Cargos/Dev Personal/devpersonal/devpersonal.component';
import { CribasComponent } from './Módulos/Productores/Cargos/Cribas/cribas/cribas.component';
import { ComisionesComponent } from './Módulos/Productores/Cargos/Comisiones/comisiones/comisiones.component';
import { PagoproductoalmacenComponent } from './Módulos/Productores/Abonos/PDP-Almacen/pagoproductoalmacen/pagoproductoalmacen.component';
import { PagoproductoproductorComponent } from './Módulos/Productores/Abonos/PDP-Productor/pagoproductoproductor/pagoproductoproductor.component';
import { AbonodineroComponent } from './Módulos/Productores/Abonos/Abono Monetario/abonodinero/abonodinero.component';
import { DevinsumoComponent } from './Módulos/Productores/Abonos/Dev Insumo/devinsumo/devinsumo.component';
import { ListaproductoresComponent } from './listaproductores/listaproductores.component';
import { ListainsumosComponent } from './listainsumos/listainsumos.component';
import { MovimientosinsumocreditoComponent } from './Módulos/Productores/Cargos/Insumo a Credito/movimientosinsumocredito/movimientosinsumocredito.component';
import { MovimientosinsumocontadoComponent } from './Módulos/Productores/Cargos/Insumo a Contado/movimientosinsumocontado/movimientosinsumocontado.component';
import { MovimientosdevpersonalComponent } from './Módulos/Productores/Cargos/Dev Personal/movimientosdevpersonal/movimientosdevpersonal.component';
import { MovimientosprestamosdineroComponent } from './Módulos/Productores/Cargos/Prestamo Monetario/movimientosprestamosdinero/movimientosprestamosdinero.component';
import { MovimientoscribasComponent } from './Módulos/Productores/Cargos/Cribas/movimientoscribas/movimientoscribas.component';
import { MovimientoscomisionesComponent } from './Módulos/Productores/Cargos/Comisiones/movimientoscomisiones/movimientoscomisiones.component';
import { MovimientospagoproductoalmacenComponent } from './Módulos/Productores/Abonos/PDP-Almacen/movimientospagoproductoalmacen/movimientospagoproductoalmacen.component';
import { MovimientospagoproductoproductorComponent } from './Módulos/Productores/Abonos/PDP-Productor/movimientospagoproductoproductor/movimientospagoproductoproductor.component';
import { MovimientosdevinsumoComponent } from './Módulos/Productores/Abonos/Dev Insumo/movimientosdevinsumo/movimientosdevinsumo.component';
import { MovimientosabonodineroComponent } from './Módulos/Productores/Abonos/Abono Monetario/movimientosabonodinero/movimientosabonodinero.component';
import { SearchcribasComponent } from './searchcribas/searchcribas.component';
import { ReporteproductorComponent } from './Reportes/reporteproductor/reporteproductor.component';
import { ReporteinsumoComponent } from './Reportes/reporteinsumo/reporteinsumo.component';
import { CatalogocontadoresComponent } from './Catálogos/Productos/Contadores/catalogocontadores/catalogocontadores.component';
import { TemporadaProductorComponent } from './Reportes/temporada-productor/temporada-productor.component';
import { ReportecribasComponent } from './Reportes/reportecribas/reportecribas.component';
import { CargamasivaComponent } from './cargamasiva/cargamasiva.component';
import { PoraplicarComponent } from './Módulos/Bancos/Dépositos/Por Aplicar/poraplicar/poraplicar.component';
import { PorabonarComponent } from './Módulos/Bancos/Retiros/Por Abonar/porabonar/porabonar.component';
import { MovimientosporabonarComponent } from './Módulos/Bancos/Retiros/Por Abonar/movimientosporabonar/movimientosporabonar.component';
import { MovimientosporaplicarComponent } from './Módulos/Bancos/Dépositos/Por Aplicar/movimientosporaplicar/movimientosporaplicar.component';
import { SearchporaplicarComponent } from './searchporaplicar/searchporaplicar.component';
import { SearchporabonarComponent } from './searchporabonar/searchporabonar.component';
import { CargamasivabancosComponent } from './cargamasivabancos/cargamasivabancos.component';
import { ProductoresCargamasivaComponent } from './productores-cargamasiva/productores-cargamasiva.component';
import { DevbultosComponent } from './devbultos/devbultos.component';
import { EntregabultosComponent } from './entregabultos/entregabultos.component';
import { CargamasivaabonoprodComponent } from './cargamasivaabonoprod/cargamasivaabonoprod.component';

const routes: Routes = [
  {path: '', redirectTo:'/login',pathMatch: 'full'},
  {path: 'login', component: LoginComponent},
  {path: 'clientes', component: ClientesComponent, canActivate: [AuthGuard] },
  {path: 'productos', component: ProductosComponent, canActivate: [AuthGuard] },
  {path: 'bancos', component: BancosComponent, canActivate: [AuthGuard]},
  {path: 'transportistas', component: TransportistasComponent, canActivate: [AuthGuard] },
  {path: 'gastos', component: GastosComponent, canActivate: [AuthGuard] },
  {path: 'prestatarios', component: PrestatariosComponent, canActivate: [AuthGuard] },
  {path: 'credito', component: CreditoComponent , canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'movimientoscredito', component: MovimientoscreditoComponent, canActivate: [AuthGuard]  },
  {path: 'productos', component: ProductosComponent, canActivate: [AuthGuard]  },
  {path: 'listaproducto', component: ListaproductoComponent, canActivate: [AuthGuard] },
  {path: 'buscarnotacredito',component: SearchcreditoformComponent, canActivate: [AuthGuard] },
  {path: 'imprimircredito', component: PrintformcreditoComponent, canActivate: [AuthGuard] },
  {path: 'catalogomaniobras', component: CatalogoManiobrasComponent},
  {path: 'movimientosmaniobras', component: MovimientosManiobrasComponent , canActivate: [AuthGuard]},
  {path: 'proveedores', component: ProveedorComponent , canActivate: [AuthGuard]},
  {path: 'contado', component: ContadoComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'movimientoscontado', component: MovimientoscontadoComponent, canActivate: [AuthGuard] },
  {path: 'imprimircontado', component: PrintcontadoComponent, canActivate: [AuthGuard] },
  {path: 'compras', component: ComprasComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'eboleta', component: EboletaComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'devventa', component: DevventaComponent , canActivate: [AuthGuard], canDeactivate: [CanDeactivateGuard]},
  {path: 'procesos', component: ProcesosComponent , canActivate: [AuthGuard], canDeactivate: [CanDeactivateGuard]},
  {path: 'cobranza', component: CobranzaComponent , canActivate: [AuthGuard], canDeactivate: [CanDeactivateGuard]},
  {path: 'rentas', component: RentasComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'pagoprestamos', component: PagoprestamosComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'pagoproveedor', component: PagoproveedoresComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'gasto', component: GastoComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'prestamos', component: PrestamosComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'pagotransporte', component: PagotransporteComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'transferencias', component: TransferenciasComponent, canActivate: [AuthGuard] , canDeactivate: [CanDeactivateGuard]},
  {path: 'movimientosdevventa', component: MovimientosdevventaComponent, canActivate: [AuthGuard] },
  {path: 'movimientoscompras', component: MovimientoscomprasComponent, canActivate: [AuthGuard] },
  {path:'movimientoseboleta',component:MovimientoseboletaComponent, canActivate: [AuthGuard]  },
  {path:'movimientostransporte',component:MovimientostransportistasComponent, canActivate: [AuthGuard]  },
  {path:'movimientosprocesos',component:MovimientosprocesosComponent, canActivate: [AuthGuard]  },
  {path:'movimientoscobranza',component:MovimientoscobranzaComponent , canActivate: [AuthGuard] },
  {path:'movimientosrentas',component:MovimientosrentasComponent, canActivate: [AuthGuard]  },
  {path:'movimientospagoprestamos',component:MovimientospagoprestamosComponent, canActivate: [AuthGuard]  },
  {path:'movimientospagoproveedores',component:MovimientospagoproveedoresComponent, canActivate: [AuthGuard]  },
  {path:'movimientosgasto',component:MovimientosgastosComponent, canActivate: [AuthGuard]  },
  {path:'movimientosprestamos',component:MovimientosprestamosComponent, canActivate: [AuthGuard]  },
  {path:'movimientospagotransporte',component:MovimientospagotransporteComponent, canActivate: [AuthGuard]  },
  {path:'movimientostransferencias',component:MovimientostransferenciasComponent },
  {path:'buscareboleta', component: SearchformComponent, canActivate: [AuthGuard]  },
  {path: 'buscarnotacobranza', component: SearchcobranzaComponent, canActivate: [AuthGuard]  },
  {path: 'buscarnotarentas', component: SearchrentasComponent, canActivate: [AuthGuard]  },
  {path: 'buscarnotatransferencia', component: SearchtransferenciasComponent , canActivate: [AuthGuard]},
  {path: 'imprimircobranza', component: PrintCobranzaComponent},
  {path: 'reportecliente',component: ReporteclienteComponent},
  {path: 'reporteproducto', component: ReporteproductoComponent},
  {path: 'reporteproveedor', component: ReporteproveedorComponent},
  {path: 'reportebanco', component: ReportebancoComponent},
  {path: 'reporteprestatario', component: ReporteprestatarioComponent},
  {path: 'reportetransportista', component: ReportetransportistaComponent},
  {path: 'reporteutilidad', component: ReporteutilidadComponent},
  {path: 'reportegastos', component: ReportegastosComponent},
  {path: 'concentradogastos', component: ConcentradogastosComponent},
  {path: 'reportemaniobristas',component: ReportemaniobristasComponent},
  {path: 'imprimirprestamo', component: PrintprestamoComponent},
  {path: 'reporterentas', component: ReporterentasComponent},
  {path: 'inicio', component: HomeComponent},
  {path: 'productores', component: CatalogoproductoresComponent, canActivate: [AuthGuard]},
  {path: 'insumos', component: CatalogoinsumosComponent , canActivate: [AuthGuard]},
  {path: 'insumocredito', component: InsumocreditoComponent, canActivate: [AuthGuard]},
  {path: 'insumocontado', component: InsumocontadoComponent, canActivate: [AuthGuard]},
  {path: 'prestamodinero', component: PrestamosdineroComponent, canActivate: [AuthGuard]},
  {path: 'devpersonal', component: DevpersonalComponent, canActivate: [AuthGuard]},
  {path: 'criba', component: CribasComponent, canActivate: [AuthGuard]},
  {path: 'comisiones', component: ComisionesComponent, canActivate: [AuthGuard]},
  {path: 'pagoprodalmacen', component: PagoproductoalmacenComponent, canActivate: [AuthGuard]},
  {path: 'pagoprodproductor', component: PagoproductoproductorComponent, canActivate: [AuthGuard]},
  {path: 'abonodinero', component: AbonodineroComponent, canActivate: [AuthGuard]},
  {path: 'devinsumo', component: DevinsumoComponent, canActivate: [AuthGuard]},
  {path: 'listaproductores', component: ListaproductoresComponent, canActivate: [AuthGuard]},
  {path: 'listainsumos', component: ListainsumosComponent, canActivate: [AuthGuard]},
  {path: 'movimientosinsumoscreditos', component: MovimientosinsumocreditoComponent , canActivate: [AuthGuard]},
  {path: 'movimientosinsumoscontados', component: MovimientosinsumocontadoComponent , canActivate: [AuthGuard]},
  {path: 'movimientosdevpersonal', component: MovimientosdevpersonalComponent , canActivate: [AuthGuard]},
  {path: 'movimientosprestamodinero', component: MovimientosprestamosdineroComponent , canActivate: [AuthGuard]},
  {path: 'movimientoscribas', component: MovimientoscribasComponent , canActivate: [AuthGuard]},
  {path: 'movimientoscomisiones', component: MovimientoscomisionesComponent , canActivate: [AuthGuard]},
  {path: 'movimientospagoprodalmacen', component: MovimientospagoproductoalmacenComponent , canActivate: [AuthGuard]},
  {path: 'movimientospagoprodproductor', component: MovimientospagoproductoproductorComponent , canActivate: [AuthGuard]},
  {path: 'movimientosdevinsumos', component: MovimientosdevinsumoComponent , canActivate: [AuthGuard]},
  {path: 'movimientosabonodinero', component: MovimientosabonodineroComponent  , canActivate: [AuthGuard]},
  {path: 'buscarcriba', component: SearchcribasComponent},
  {path: 'reporteproductor', component: ReporteproductorComponent},
  {path: 'reporteinsumo', component: ReporteinsumoComponent},
  {path: 'catalogocontadores', component: CatalogocontadoresComponent, canActivate:[AuthGuard]},
  {path: 'reportetemporada', component: TemporadaProductorComponent},
  {path: 'reportecribas', component: ReportecribasComponent},
  {path: 'cargamasiva', component: CargamasivaComponent},
  {path: 'poraplicar', component: PoraplicarComponent},
  {path: 'porabonar', component: PorabonarComponent},
  {path: 'movimientosporabonar', component: MovimientosporabonarComponent},
  {path: 'movimientosporaplicar', component: MovimientosporaplicarComponent},
  {path: 'buscarnotaporaplicar', component: SearchporaplicarComponent},
  {path: 'buscarnotaporabonar', component: SearchporabonarComponent},
  {path: 'cargamasivabancos', component: CargamasivabancosComponent},
  {path: 'cargamasivainsumoproductores', component: ProductoresCargamasivaComponent},
  {path: 'devbultos', component: DevbultosComponent},
  {path: 'entregabultos', component: EntregabultosComponent},
  {path: 'cargamasivaabonoproductores', component: CargamasivaabonoprodComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }