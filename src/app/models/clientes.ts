export interface Cliente {
    codigo: string;
    nombre: string;
    direccion: string;
    telefono: string;
    limiteDeCredito: number;
    saldoInicial: number;
    totalCredito: number;
    totalCobranza: number;
    estado: string;
}