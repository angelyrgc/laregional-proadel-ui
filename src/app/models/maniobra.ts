export interface Maniobra {
    TipoDoc: string;
    Fecha: string;
    Folio: bigint;
    cliente: string;
    tipodenota: string;
    Foliodenota: number;
    cantidad: number;
    codigo: string;
    concepto: string;
    chofer: string;
    maniobra: string;
    tarifa: number;
    importe: number;
    total: number;
    estado: string;
    bultos: number;
    responsable: string;
}