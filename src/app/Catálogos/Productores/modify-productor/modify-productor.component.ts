import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Productor } from 'src/app/models/productor';
import { ProductorEdit } from 'src/app/models/productoredit';
import { ApiContadoresService } from 'src/app/services/api-contadores.service';
import { ApiProductorService } from 'src/app/services/api-productor.service';
import { ApiProductosService } from 'src/app/services/api-productos.service';

@Component({
    selector: 'app-modify-productor',
    templateUrl: './modify-productor.component.html',
    styleUrls: ['./modify-productor.component.scss'],
    standalone: false
})
export class ModifyProductorComponent {
  public codigo!: string;
    public nombre!: string;
    public lote!: string;
    public contador!: string;
    public telefono!: string;
    isLoading!: boolean;
    public catalogoP!: any;
    public producto!: string;
    public catalogoCont!: any;
    public clientes!: any;
    public dataCliente!: any;
    public loteActual!: any;

    

    constructor(
        public dialogRef : MatDialogRef<ModifyProductorComponent>,
        public api: ApiProductorService,
        public snackBar: MatSnackBar,
        public apiProductos: ApiProductosService,
        public apiContador: ApiContadoresService,
        public apiProductor: ApiProductorService
        
        
    ) {}

    ngOnInit(): void {


        this.getContador();
        this.getClientes();
        this.getProductos();
    }
    close() {
        this.dialogRef.close();
    }

    getClientes() {
      this.isLoading = true;
        this.apiProductor.getProductores().subscribe((response: { data: any; }) => {
            this.clientes = response.data;
            this.isLoading = false;
        })
  
    }


    addCliente() {
      this.isLoading = true;

      var lote;

      if (this.lote === undefined) {
        lote = this.loteActual
      }
      else {
        lote = this.lote
      }

      const cliente: ProductorEdit = {
          Nombre: this.nombre,
          Lote: lote,
          Contador: this.contador,
        

      };

      this.apiProductor.editProductor(this.codigo, cliente).subscribe(response => {
          if(response.exito === 1) {
              this.dialogRef.close();
              window.alert("Productor modificado")
              this.isLoading = false;
          }
          else if (response.exito === 0) {
              window.alert("Ocurrió un error, intentalo más tarde")
              this.isLoading = false;
              
          }
      })
  

  }


  getData() {
    this.isLoading = true;
    this.apiProductor.getProductores().subscribe((desc: any)=> {

         
          this.dataCliente = desc.data.filter((c: any) => c.codigo === this.codigo);
         
          this.nombre = this.dataCliente[0].nombre
          
          this.loteActual = this.dataCliente[0].lote
          this.contador = this.dataCliente[0].contador

          this.isLoading = false;
          
        })    
}




    
    getProductos() {
        this.isLoading = true;
        
        this.apiProductos.getProductoDisponible().subscribe(response => {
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
