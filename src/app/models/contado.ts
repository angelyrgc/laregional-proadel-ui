export interface Contado {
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
    bultos: number;
    destino: string;
    formaDePago: string;
    banco: string;
    estado: string;
    responsable: string;
}