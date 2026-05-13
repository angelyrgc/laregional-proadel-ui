import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoginComponent } from './login/login.component';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ClientesComponent } from './Catálogos/Clientes/clientes.component';
import { ProductosComponent } from './Catálogos/Productos/productos.component';
import { BancosComponent } from './Catálogos/Bancos/bancos.component';
import { GastosComponent } from './Catálogos/Gastos/gastos.component';
import { TransportistasComponent } from './Catálogos/Transportistas/transportistas.component';
import { PrestatariosComponent } from './Catálogos/Prestatarios/prestatarios.component';
import {MatTableModule} from '@angular/material/table';
import {MatDialogModule} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button'
import { MatInputModule } from "@angular/material/input";
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { NewClientDialogComponent } from './Catálogos/Clientes/newclientdialog/newclientdialog.component';
import { CreditoComponent } from './Módulos/Clientes/Crédito/credito.component';
import { MovimientoscreditoComponent } from './Módulos/Clientes/Crédito/movimientoscredito/movimientoscredito.component';
import { ListaproductoComponent } from './listaproducto/listaproducto.component';
import { ListaclienteComponent } from './listacliente/listacliente.component';
import { DeletecreditoComponent } from './Módulos/Clientes/Crédito/deletecredito/deletecredito.component';
import { SearchcreditoComponent } from './Módulos/Clientes/Crédito/searchcredito/searchcredito.component';
import { SearchcreditoformComponent } from './Módulos/Clientes/Crédito/searchcredito/searchcreditoform/searchcreditoform.component';
import { PrintformcreditoComponent } from './Módulos/Clientes/Crédito/printformcredito/printformcredito.component';
import { CatalogoManiobrasComponent } from './maniobrasform/catalogo-maniobras/catalogo-maniobras.component';
import { ManiobrasformComponent } from './maniobrasform/maniobrasform.component';
import {MatSelectModule} from '@angular/material/select';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { MovimientosManiobrasComponent } from './maniobrasform/movimientos-maniobras/movimientos-maniobras.component';
import { BultosComponent } from './bultos/bultos.component';
import { CurrencyPipe } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { DeleteClientDialogComponent } from './Catálogos/Clientes/deleteclientdialog/deleteclientdialog.component';
import { LimiteCreditoDialog } from './Catálogos/Clientes/limitecreditodialog/limitecreditodialog.component';
import { NewProductoDialog } from './Catálogos/Productos/newproductodialog/newproductodialog.component';
import { DeleteProductoDialogComponent } from './Catálogos/Productos/deleteproductodialog/deleteproductodialog.component';
import { PrecioProductoDialog } from './Catálogos/Productos/precioproductodialog/precioproductodialog.component';
import { DeleteProveedorDialogComponent } from './Catálogos/Proveedores/deleteprovdialog/deleteproveedordialog.component';
import { NewProveedorDialogComponent } from './Catálogos/Proveedores/newprovdialog/newproveedordialog.component';
import { ProveedorComponent } from './Catálogos/Proveedores/proveedores.component';
import { DeleteBancoDialogComponent } from './Catálogos/Bancos/deletebancodialog/deletebancodialog.component';
import { NewBancoDialogComponent } from './Catálogos/Bancos/newbancodialog/newbancodialog.component';
import { DeleteGastoDialogComponent } from './Catálogos/Gastos/deletegastodialog/deletegastodialog.component';
import { NewGastoDialogComponent } from './Catálogos/Gastos/newgastodialog/newgastodialog.component';
import { DeletePrestatarioDialogComponent } from './Catálogos/Prestatarios/deleteprestatariodialog/deleteprestatariodialog.component';
import { NewPrestatarioDialogComponent } from './Catálogos/Prestatarios/newprestatariodialog/newprestatariodialog.component';
import { DeleteTransportistaDialogComponent } from './Catálogos/Transportistas/deletetransportistadialog/deletetransportistadialog.component';
import { NewTransportistaDialogComponent } from './Catálogos/Transportistas/newtransportistadialog/newtransportistadialog.component';
import { ModifyManiobrasDialog } from './Catálogos/Productos/modifymaniobrasdialog/modifymaniobrasdialog.component';
import { ContadoComponent } from './Módulos/Clientes/Contado/contado.component';
import { MovimientoscontadoComponent } from './Módulos/Clientes/Contado/movimientoscontado/movimientoscontado.component';
import { PrintcontadoComponent } from './printcontado/printcontado.component';
import { EboletaComponent } from './Módulos/Proveedores/E-Boleta/eboleta.component';
import { DevventaComponent } from './Módulos/Clientes/Devoluciones/devventa.component';
import { ProcesosComponent } from './Módulos/Utilerias/Procesos/procesos.component';
import { CobranzaComponent } from './Módulos/Bancos/Dépositos/Cobranza/cobranza.component';
import { RentasComponent } from './Módulos/Bancos/Dépositos/Rentas/rentas.component';
import { PagoprestamosComponent } from './Módulos/Bancos/Dépositos/Pago de Préstamos/pagoprestamos.component';
import { PagoproveedoresComponent } from './Módulos/Bancos/Retiros/Pago a Proveedor/pagoproveedores.component';
import { GastoComponent } from './Módulos/Bancos/Retiros/Gastos/gasto.component';
import { PrestamosComponent } from './Módulos/Bancos/Retiros/Préstamos/prestamos.component';
import { TransferenciasComponent } from './Módulos/Bancos/Transferencias/transferencias.component';
import { PagotransporteComponent } from './Módulos/Bancos/Retiros/Pago a Transporte/pagotransporte.component';
import { ComprasComponent } from './Módulos/Proveedores/Compras/compras.component';
import { ListaproveedorComponent } from './listaproveedor/listaproveedor.component';
import { MovimientosdevventaComponent } from './Módulos/Clientes/Devoluciones/movimientosdevventa/movimientosdevventa.component';
import { MovimientoseboletaComponent } from './Módulos/Proveedores/E-Boleta/movimientoseboleta/movimientoseboleta.component';
import { MovimientostransportistasComponent } from './Módulos/Proveedores/E-Boleta/movimientostransportistas/movimientostransportistas.component';
import { MovimientoscomprasComponent } from './Módulos/Proveedores/Compras/movimientoscompras/movimientoscompras.component';
import { MovimientosprocesosComponent } from './Módulos/Utilerias/Procesos/movimientosprocesos/movimientosprocesos.component';
import { MovimientoscobranzaComponent } from './Módulos/Bancos/Dépositos/Cobranza/movimientoscobranza/movimientoscobranza.component';
import { MovimientosrentasComponent } from './Módulos/Bancos/Dépositos/Rentas/movimientosrentas/movimientosrentas.component';
import { MovimientospagoprestamosComponent } from './Módulos/Bancos/Dépositos/Pago de Préstamos/movimientospagoprestamos/movimientospagoprestamos.component';
import { MovimientospagoproveedoresComponent } from './Módulos/Bancos/Retiros/Pago a Proveedor/movimientospagoproveedores/movimientospagoproveedores.component';
import { MovimientosgastosComponent } from './Módulos/Bancos/Retiros/Gastos/movimientosgastos/movimientosgastos.component';
import { MovimientosprestamosComponent } from './Módulos/Bancos/Retiros/Préstamos/movimientosprestamos/movimientosprestamos.component';
import { MovimientospagotransporteComponent } from './Módulos/Bancos/Retiros/Pago a Transporte/movimientospagotransporte/movimientospagotransporte.component';
import { MovimientostransferenciasComponent } from './Módulos/Bancos/Transferencias/movimientostransferencias/movimientostransferencias.component';
import { DeleteProcesoDialogComponent } from './Módulos/Utilerias/Procesos/deleteprocesodialog/deleteprocesodialog.component';
import { SearchBoletaDialogComponent } from './Módulos/Proveedores/E-Boleta/searchboletadialog/searchboletadialog.component';
import { SearchformComponent } from './Módulos/Proveedores/E-Boleta/searchform/searchform.component';
import { SearchcobranzaComponent } from './searchcobranza/searchcobranza.component';
import { SearchrentasComponent } from './searchrentas/searchrentas.component';
import { SearchtransferenciasComponent } from './searchtransferencias/searchtransferencias.component';
import { AuthGuard } from './security/auth.guard';
import { JwtInterceptor } from './security/jwt.interceptor';
import { CanDeactivateGuard } from './security/candeactivate.guard';
import { PrintCobranzaComponent } from './printcobranza/printcobranza.component';
import { ReporteclienteComponent } from './Reportes/reportecliente/reportecliente.component';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { ReporteproductoComponent } from './Reportes/reporteproducto/reporteproducto.component';
import { ReporteproveedorComponent } from './Reportes/reporteproveedor/reporteproveedor.component';
import { ReportebancoComponent } from './Reportes/reportebanco/reportebanco.component';
import { ReportegastosComponent } from './Reportes/reportegastos/reportegastos.component';
import { ReporteprestatarioComponent } from './Reportes/reporteprestatario/reporteprestatario.component';
import { ReportetransportistaComponent } from './Reportes/reportetransportista/reportetransportista.component';
import { ReporteutilidadComponent } from './Reportes/reporteutilidad/reporteutilidad.component';
import { ConcentradogastosComponent } from './Reportes/concentradogastos/concentradogastos.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { SideBarComponent } from './side-bar/side-bar.component';
import { ReportemaniobristasComponent } from './Reportes/reportemaniobristas/reportemaniobristas.component';
import {CdkAccordionModule} from '@angular/cdk/accordion';
import { SaldototaldialogComponent } from './saldototaldialog/saldototaldialog.component';
import { PrintprestamoComponent } from './printprestamo/printprestamo.component';
import { ReporterentasComponent } from './Reportes/reporterentas/reporterentas.component';
import { InactivedialogComponent } from './inactivedialog/inactivedialog.component';
import { ActivedialogComponent } from './activedialog/activedialog.component';
import { LoadingComponent } from './loading/loading.component';
import { CatalogoproductoresComponent } from './Catálogos/Productores/catalogoproductores/catalogoproductores.component';
import { InsumocreditoComponent } from './Módulos/Productores/Cargos/Insumo a Credito/insumocredito/insumocredito.component';
import { MovimientosinsumocreditoComponent } from './Módulos/Productores/Cargos/Insumo a Credito/movimientosinsumocredito/movimientosinsumocredito.component';
import { InsumocontadoComponent } from './Módulos/Productores/Cargos/Insumo a Contado/insumocontado/insumocontado.component';
import { MovimientosinsumocontadoComponent } from './Módulos/Productores/Cargos/Insumo a Contado/movimientosinsumocontado/movimientosinsumocontado.component';
import { DevpersonalComponent } from './Módulos/Productores/Cargos/Dev Personal/devpersonal/devpersonal.component';
import { MovimientosdevpersonalComponent } from './Módulos/Productores/Cargos/Dev Personal/movimientosdevpersonal/movimientosdevpersonal.component';
import { CribasComponent } from './Módulos/Productores/Cargos/Cribas/cribas/cribas.component';
import { MovimientoscribasComponent } from './Módulos/Productores/Cargos/Cribas/movimientoscribas/movimientoscribas.component';
import { ComisionesComponent } from './Módulos/Productores/Cargos/Comisiones/comisiones/comisiones.component';
import { MovimientoscomisionesComponent } from './Módulos/Productores/Cargos/Comisiones/movimientoscomisiones/movimientoscomisiones.component';
import { PrestamosdineroComponent } from './Módulos/Productores/Cargos/Prestamo Monetario/prestamosdinero/prestamosdinero.component';
import { MovimientosprestamosdineroComponent } from './Módulos/Productores/Cargos/Prestamo Monetario/movimientosprestamosdinero/movimientosprestamosdinero.component';
import { PagoproductoalmacenComponent } from './Módulos/Productores/Abonos/PDP-Almacen/pagoproductoalmacen/pagoproductoalmacen.component';
import { MovimientospagoproductoalmacenComponent } from './Módulos/Productores/Abonos/PDP-Almacen/movimientospagoproductoalmacen/movimientospagoproductoalmacen.component';
import { PagoproductoproductorComponent } from './Módulos/Productores/Abonos/PDP-Productor/pagoproductoproductor/pagoproductoproductor.component';
import { MovimientospagoproductoproductorComponent } from './Módulos/Productores/Abonos/PDP-Productor/movimientospagoproductoproductor/movimientospagoproductoproductor.component';
import { AbonodineroComponent } from './Módulos/Productores/Abonos/Abono Monetario/abonodinero/abonodinero.component';
import { MovimientosabonodineroComponent } from './Módulos/Productores/Abonos/Abono Monetario/movimientosabonodinero/movimientosabonodinero.component';
import { DevinsumoComponent } from './Módulos/Productores/Abonos/Dev Insumo/devinsumo/devinsumo.component';
import { MovimientosdevinsumoComponent } from './Módulos/Productores/Abonos/Dev Insumo/movimientosdevinsumo/movimientosdevinsumo.component';
import { ListaproductoresComponent } from './listaproductores/listaproductores.component';
import { ListainsumosComponent } from './listainsumos/listainsumos.component';
import { NewproductorComponent } from './Catálogos/Productores/newproductor/newproductor.component';
import { DeleteproductordialogComponent } from './Catálogos/Productores/deleteproductordialog/deleteproductordialog.component';
import { ModifylotedialogComponent } from './Catálogos/Productores/modifylotedialog/modifylotedialog.component';
import { DeleteinsumodialogComponent } from './Catálogos/Insumos/deleteinsumodialog/deleteinsumodialog.component';
import { NewinsumodialogComponent } from './Catálogos/Insumos/newinsumodialog/newinsumodialog.component';
import { PrecioinsumodialogComponent } from './Catálogos/Insumos/precioinsumodialog/precioinsumodialog.component';
import { CatalogoinsumosComponent } from './Catálogos/Insumos/catalogoinsumos/catalogoinsumos.component';
import { SearchcribasComponent } from './searchcribas/searchcribas.component';
import { ReporteproductorComponent } from './Reportes/reporteproductor/reporteproductor.component';
import { ReporteinsumoComponent } from './Reportes/reporteinsumo/reporteinsumo.component';
import { CatalogocontadoresComponent } from './Catálogos/Productos/Contadores/catalogocontadores/catalogocontadores.component';
import { NewdialogcontadorComponent } from './Catálogos/Productos/Contadores/newdialogcontador/newdialogcontador.component';
import { ConfirmationDialogComponent } from './confirmation-dialog/confirmation-dialog.component';
import { PasswordConfirmationComponent } from './password-confirmation/password-confirmation.component';
import { TemporadaProductorComponent } from './Reportes/temporada-productor/temporada-productor.component';
import { DeletedialogcontadorComponent } from './Catálogos/Productos/Contadores/deletedialogcontador/deletedialogcontador.component';
import { ModifydialogcontadorComponent } from './Catálogos/Productos/Contadores/modifydialogcontador/modifydialogcontador.component';
import { ReportecribasComponent } from './Reportes/reportecribas/reportecribas.component';
import { ModifyClienteDialogComponent } from './Catálogos/Clientes/modify-cliente-dialog/modify-cliente-dialog.component';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatGridListModule} from '@angular/material/grid-list';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import { ModifyProductoComponent } from './Catálogos/Productos/modify-producto/modify-producto.component';
import { ModifyProductorComponent } from './Catálogos/Productores/modify-productor/modify-productor.component';
import { ModifyBancoComponent } from './Catálogos/Bancos/modify-banco/modify-banco.component';
import { ModifyInsumoComponent } from './Catálogos/Insumos/modify-insumo/modify-insumo.component';
import { ModifyPrestatarioComponent } from './Catálogos/Prestatarios/modify-prestatario/modify-prestatario.component';
import { ModifyProveedorComponent } from './Catálogos/Proveedores/modify-proveedor/modify-proveedor.component';
import { ModifyGastoComponent } from './Catálogos/Gastos/modify-gasto/modify-gasto.component';
import { ModifyTransporteComponent } from './Catálogos/Transportistas/modify-transporte/modify-transporte.component';
import { CorteFechaFinalDialogComponent } from './corte-fecha-final-dialog/corte-fecha-final-dialog.component';
import { CorteFechaInicialDialogComponent } from './corte-fecha-inicial-dialog/corte-fecha-inicial-dialog.component';
import {MAT_DATE_LOCALE, MatNativeDateModule} from '@angular/material/core'
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import {MatTooltipModule} from '@angular/material/tooltip';
import { CargamasivaComponent } from './cargamasiva/cargamasiva.component';
import { PoraplicarComponent } from './Módulos/Bancos/Dépositos/Por Aplicar/poraplicar/poraplicar.component';
import { PorabonarComponent } from './Módulos/Bancos/Retiros/Por Abonar/porabonar/porabonar.component';
import { MovimientosporabonarComponent } from './Módulos/Bancos/Retiros/Por Abonar/movimientosporabonar/movimientosporabonar.component';
import { MovimientosporaplicarComponent } from './Módulos/Bancos/Dépositos/Por Aplicar/movimientosporaplicar/movimientosporaplicar.component';
import { SearchporaplicarComponent } from './searchporaplicar/searchporaplicar.component';
import { SearchporabonarComponent } from './searchporabonar/searchporabonar.component';
import { CargamasivabancosComponent } from './cargamasivabancos/cargamasivabancos.component';
import { DestinotortilleriasComponent } from './destinotortillerias/destinotortillerias.component';
import { ProductoresCargamasivaComponent } from './productores-cargamasiva/productores-cargamasiva.component';
import { DestinosclientesComponent } from './destinosclientes/destinosclientes.component';
import { DevbultosComponent } from './devbultos/devbultos.component';
import { EntregabultosComponent } from './entregabultos/entregabultos.component';
import { CargamasivaabonoprodComponent } from './cargamasivaabonoprod/cargamasivaabonoprod.component';


@NgModule({ declarations: [
        AppComponent,
        LoginComponent,
        ClientesComponent,
        ProductosComponent,
        BancosComponent,
        GastosComponent,
        TransportistasComponent,
        PrestatariosComponent,
        NewClientDialogComponent,
        CreditoComponent,
        MovimientoscreditoComponent,
        ListaproductoComponent,
        ListaclienteComponent,
        DeletecreditoComponent,
        SearchcreditoComponent,
        SearchcreditoformComponent,
        PrintformcreditoComponent,
        CatalogoManiobrasComponent,
        ManiobrasformComponent,
        MovimientosManiobrasComponent,
        BultosComponent,
        HomeComponent,
        DeleteClientDialogComponent,
        LimiteCreditoDialog,
        NewProductoDialog,
        DeleteProductoDialogComponent,
        PrecioProductoDialog,
        ProveedorComponent,
        NewProveedorDialogComponent,
        DeleteProveedorDialogComponent,
        NewBancoDialogComponent,
        DeleteBancoDialogComponent,
        NewGastoDialogComponent,
        DeleteGastoDialogComponent,
        NewTransportistaDialogComponent,
        DeleteTransportistaDialogComponent,
        NewPrestatarioDialogComponent,
        DeletePrestatarioDialogComponent,
        ModifyManiobrasDialog,
        ContadoComponent,
        MovimientoscontadoComponent,
        PrintcontadoComponent,
        EboletaComponent,
        DevventaComponent,
        ProcesosComponent,
        CobranzaComponent,
        RentasComponent,
        PagoprestamosComponent,
        PagoproveedoresComponent,
        GastoComponent,
        PrestamosComponent,
        TransferenciasComponent,
        PagotransporteComponent,
        ComprasComponent,
        ListaproveedorComponent,
        MovimientosdevventaComponent,
        MovimientoseboletaComponent,
        MovimientostransportistasComponent,
        MovimientoscomprasComponent,
        MovimientosprocesosComponent,
        MovimientoscobranzaComponent,
        MovimientosrentasComponent,
        MovimientospagoprestamosComponent,
        MovimientospagoproveedoresComponent,
        MovimientosgastosComponent,
        MovimientosprestamosComponent,
        MovimientospagotransporteComponent,
        MovimientostransferenciasComponent,
        DeleteProcesoDialogComponent,
        SearchBoletaDialogComponent,
        SearchformComponent,
        SearchcobranzaComponent,
        SearchrentasComponent,
        SearchtransferenciasComponent,
        PrintCobranzaComponent,
        ReporteclienteComponent,
        ReporteproductoComponent,
        ReporteproveedorComponent,
        ReportebancoComponent,
        ReportegastosComponent,
        ReporteprestatarioComponent,
        ReportetransportistaComponent,
        ReporteutilidadComponent,
        ConcentradogastosComponent,
        NavBarComponent,
        SideBarComponent,
        ReportemaniobristasComponent,
        SaldototaldialogComponent,
        PrintprestamoComponent,
        ReporterentasComponent,
        InactivedialogComponent,
        ActivedialogComponent,
        LoadingComponent,
        CatalogoproductoresComponent,
        CatalogoinsumosComponent,
        InsumocreditoComponent,
        MovimientosinsumocreditoComponent,
        InsumocontadoComponent,
        MovimientosinsumocontadoComponent,
        DevpersonalComponent,
        MovimientosdevpersonalComponent,
        CribasComponent,
        MovimientoscribasComponent,
        ComisionesComponent,
        MovimientoscomisionesComponent,
        PrestamosdineroComponent,
        MovimientosprestamosdineroComponent,
        PagoproductoalmacenComponent,
        MovimientospagoproductoalmacenComponent,
        PagoproductoproductorComponent,
        MovimientospagoproductoproductorComponent,
        AbonodineroComponent,
        MovimientosabonodineroComponent,
        DevinsumoComponent,
        MovimientosdevinsumoComponent,
        ListaproductoresComponent,
        ListainsumosComponent,
        NewproductorComponent,
        DeleteproductordialogComponent,
        ModifylotedialogComponent,
        DeleteinsumodialogComponent,
        NewinsumodialogComponent,
        PrecioinsumodialogComponent,
        SearchcribasComponent,
        ReporteproductorComponent,
        ReporteinsumoComponent,
        CatalogocontadoresComponent,
        NewdialogcontadorComponent,
        ConfirmationDialogComponent,
        PasswordConfirmationComponent,
        TemporadaProductorComponent,
        DeletedialogcontadorComponent,
        ModifydialogcontadorComponent,
        ReportecribasComponent,
        ModifyClienteDialogComponent,
        ModifyProductoComponent,
        ModifyProductorComponent,
        ModifyBancoComponent,
        ModifyInsumoComponent,
        ModifyPrestatarioComponent,
        ModifyProveedorComponent,
        ModifyGastoComponent,
        ModifyTransporteComponent,
        CorteFechaFinalDialogComponent,
        CorteFechaInicialDialogComponent,
        CargamasivaComponent,
        PoraplicarComponent,
        PorabonarComponent,
        MovimientosporabonarComponent,
        MovimientosporaplicarComponent,
        SearchporaplicarComponent,
        SearchporabonarComponent,
        CargamasivabancosComponent,
        DestinotortilleriasComponent,
        ProductoresCargamasivaComponent,
        DestinosclientesComponent,
        DevbultosComponent,
        EntregabultosComponent,
        CargamasivaabonoprodComponent,
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        ReactiveFormsModule,
        FormsModule,
        MatTableModule,
        MatDialogModule,
        MatInputModule,
        MatButtonModule,
        MatSnackBarModule,
        MatSelectModule,
        MatCheckboxModule,
        CurrencyPipe,
        MatDatepickerModule,
        CdkAccordionModule,
        MatToolbarModule,
        MatGridListModule,
        MatIconModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatSidenavModule,
        MatListModule,
        MatTooltipModule], providers: [
        AuthGuard,
        CanDeactivateGuard,
        { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
        { provide: MAT_DATE_LOCALE, useValue: 'es-ES' },
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class AppModule { }