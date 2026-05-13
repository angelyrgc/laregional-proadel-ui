export interface NuevoCredito {
    TipoDoc: string;
    Fecha: string;
    Folio: bigint;
    cliente: string;
    codigo: string;
    cantidad: number;
    concepto: string;
    precio: number;
    importe: number;
    total: number;
    destino: string;
    bultos: number;
    estado: string;
    responsable: string;

}