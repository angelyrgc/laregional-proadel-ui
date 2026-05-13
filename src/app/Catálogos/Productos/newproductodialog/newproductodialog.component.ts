import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Cliente } from "src/app/models/clientes";
import { Maniobra } from "src/app/models/maniobra";
import { Maniobras } from "src/app/models/maniobras";
import { Producto } from "src/app/models/producto";
import { ProductoManiobra } from "src/app/models/productoManiobra";
import { ApiCatalogoManiobrasService } from "src/app/services/api-catalogo-maniobras.service";
import { ApiClienteService } from "src/app/services/api-cliente.service";
import { ApiGeneralDataService } from "src/app/services/api-general-data.service";
import { ApiManiobrasService } from "src/app/services/api-maniobras.service";
import { ApiProductosService } from "src/app/services/api-productos.service";

@Component({
    templateUrl: 'newproductodialog.component.html',
    styleUrls: ['./newproductodialog.component.scss'],
    standalone: false
})

export class NewProductoDialog {

    public codigo!: string;
    public descripcion: string = '';
    public precio: number = 0;
    public unidad: string = '';
    public precioDescarga: number = 0;
    public precioCarga: number = 0;
    public precioCargaDescarga: number = 0;
    private temporada!: any;
    public responsable: string = '';
    isLoading!:boolean;


    constructor(
        public dialogRef : MatDialogRef<NewProductoDialog>,
        public apiProducto: ApiProductosService,
        public snackBar: MatSnackBar,
        public apiManiobra: ApiCatalogoManiobrasService,
        private apiTemporada: ApiGeneralDataService
        
    ) {

        this.apiTemporada.getLastTemporada().subscribe(response => {
            console.log(response.data.length)
            if (response.data.length === 0) {
              this.temporada = response.data.temporadaInicial;
            }
            else {
              this.temporada = response.data[0].temporadaInicial;
            }

          })
       
    }

    close() {
        this.dialogRef.close();
    }

    addProducto() {

        this.isLoading = true;

        if (this.codigo === '' || this.codigo === '0' || this.codigo === undefined) {
            window.alert("Ingresa un código válido")
            this.isLoading = false;
        }
        

        else {

            
            const producto: Producto = {
                codigo: this.codigo,
                descripcion: this.descripcion,
                unidad: this.unidad,
                precio: this.precio,
                precioCarga: this.precioCarga,
                precioDescarga: this.precioDescarga,
                precioCargaDescarga: this.precioCargaDescarga,
                temporada: '2023',
                responsable: '',
                entradasBoleta: 0,
                entradasDevolucion: 0,
                entradasProcesos: 0,
                salidasContado: 0,
                salidasCredito: 0,
                salidasProcesos: 0,
                salidasDevolucion: 0,
                salidasInsumoContado: 0,
                salidasInsumoCredito: 0,
                inventarioInicial: 0,
                estado: "ACTIVO"
    
            };
    
            this.apiProducto.addProducto(producto).subscribe(response => {
                if(response.exito === 1) {
                    this.dialogRef.close();
                    this.isLoading = false;
                }
                else if (response.exito === 0) {
                    window.alert("Este producto ya existe")
                    this.isLoading = false;
                    
                }
            })
        
        }



    }


}