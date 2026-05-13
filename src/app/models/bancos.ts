export interface Bancos {
    codigo: string;
    cuentaBancaria: string;
    depositosCobranza: number;
    depositosContado: number;
    depositosClienteNoRegistrado: number;
    depositosPagoPrestamos: number;
    depositosPorAplicar: number;
    depositosRentas: number;
    retirosGastos: number;
    retirosPrestamos: number;
    retirosPagoTransporte: number;
    retirosPagoProveedores: number;
    retirosPorAplicar: number;
    saldoInicial: number;
    estado: string;
}