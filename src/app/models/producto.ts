export interface Producto {
    codigo: string;
    descripcion: string;
    unidad: string;
    precio: number;
    precioCarga: number;
    precioDescarga: number;
    precioCargaDescarga: number;
    temporada: string;
    responsable: string;
    entradasBoleta: number;
    entradasDevolucion: number;
    entradasProcesos: number;
    salidasCredito: number;
    salidasContado: number;
    salidasProcesos: number;
    salidasDevolucion: number;
    salidasInsumoCredito: number;
    salidasInsumoContado: number;
    inventarioInicial: number;
    estado: string;
}