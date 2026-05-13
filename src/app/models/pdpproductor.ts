export interface PDPProductor {
    TipoDoc: string;
    Fecha: string;
    Folio: bigint;
    cliente: string;
    cantidad: number;
    codigo: string;
    concepto: string;
    precio: number;
    merma: number;
    impuesto: number;
    importe: number;
    total: number;
    estado: string;
    responsable: string;
    fechaReal: string;

}