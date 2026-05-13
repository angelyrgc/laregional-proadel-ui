import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { ApiGeneralDataService } from '../../../services/api-general-data.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Productor } from '../../../models/productor';
import { ApiProductorService } from '../../../services/api-productor.service';
import { LoadingService } from 'src/app/services/loading.service';
import { ApiProductosService } from 'src/app/services/api-productos.service';
import { ApiContadoresService } from 'src/app/services/api-contadores.service';

@Component({
    selector: 'app-newproductor',
    templateUrl: './newproductor.component.html',
    styleUrls: ['./newproductor.component.scss'],
    standalone: false
})
export class NewproductorComponent implements OnInit {

  public codigo!: string;
    public nombre!: string;
    public lote!: string;
    public contador!: string;
    public telefono!: string;
    isLoading!: boolean;
    public catalogoP!: any;
    public producto!: string;
    public catalogoCont!: any;

    

    constructor(
        public dialogRef : MatDialogRef<NewproductorComponent>,
        public api: ApiProductorService,
        public snackBar: MatSnackBar,
        public apiProductos: ApiProductosService,
        public apiContador: ApiContadoresService
        
        
    ) {}

    ngOnInit(): void {
        this.getProductos();
        this.getContador();
    }
    close() {
        this.dialogRef.close();
    }

    addCliente() {
        this.isLoading = true;
       
        
        const productor: Productor = {
          Codigo: this.codigo,
          Nombre: this.nombre,
          Lote: this.lote,
          Contador: this.contador,
          TelefonoContador: this.telefono,
          totalInsumoCredito: 0,
          totalPrestamoDinero: 0,
          totalDevPersonal: 0,
          totalCriba: 0,
          totalComisiones: 0,
          totalPagoProducto: 0,
          totalAbonoDinero: 0,
          totalDevInsumo: 0,
          saldoInicial: 0,
          Estado: 'ACTIVO'
        };
        console.log(productor)

       
        this.api.addProductor(productor).subscribe(response => {
            if(response.exito === 1) {
                this.dialogRef.close();
                window.alert("Productor nuevo registrado");
                this.isLoading = false;
            }
            else if (response.exito === 0) {
                window.alert("Este productor ya existe")
                this.isLoading = false;
                
            }
        })
    

    }

    getProductos() {
        this.isLoading = true;
        
        this.apiProductos.getProducto().subscribe(response => {
            this.catalogoP = response.data;
            
            this.isLoading = false;
        })

    }

    getContador() {
        this.isLoading = true;
        
        this.apiContador.getContador().subscribe(response => {
            this.catalogoCont = response.data;
        
            this.isLoading = false;
        })

    }
    

}
