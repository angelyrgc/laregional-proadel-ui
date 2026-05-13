export interface CargaMasiva {

    Id: number;

    Fecha: string;

    FolioCompra: number;

    FolioBoleta: number;

    FolioVenta: number;

    FolioManiobra: number;

    Proveedor: string;

    PesoOrigen: number;

    PesoDestino: number;

    Codigo: string;

    Concepto: string;

    PrecioProveedor: number;

    ImporteCompra: number;

    ImporteVenta: number;

    Tarifa: number;

    ImporteBoleta: number;

    ImporteTransporte: number;

    TotalCompra: number;

    TotalBoleta: number;

    TotalVenta: number; 

    TotalTransporte: number;

    LineaTransportista: string;

    NombreChofer: string;

    Telefono: string;

    Placas: string;

    ModeloYColor: string;

    Cliente: string;

    PrecioVenta: number;
}