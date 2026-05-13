export interface Insumo {
    codigo: string;
    descripcion: string;
    unidad: string;
    precio: number;
    entradasDevInsumo: number;
    salidasInsumoCredito: number;
    salidasInsumoContado: number;
    inventarioInicial: number;
    estado: string;
}