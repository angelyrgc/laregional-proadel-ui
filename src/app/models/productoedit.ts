export interface InsumoEdit {
    Descripcion: string;
    Unidad: string;
    Precio: number;
}

export interface ProductoEdit {
    Descripcion: string;
    Unidad: string;
    Precio: number;
    PrecioCarga: number;
    PrecioDescarga: number;
    PrecioCargaDescarga: number;
}