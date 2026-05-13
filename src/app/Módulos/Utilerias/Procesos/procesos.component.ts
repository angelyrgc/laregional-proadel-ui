import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Procesos } from 'src/app/models/procesos';
import { ApiGeneralDataService } from 'src/app/services/api-general-data.service';
import { ApiListaProductoService } from 'src/app/services/api-lista-producto.service';
import { ApiProcesosService } from 'src/app/services/api-procesos.service';

@Component({
    selector: 'app-procesos',
    templateUrl: './procesos.component.html',
    styleUrls: ['./procesos.component.scss'],
    standalone: false
})
export class ProcesosComponent implements OnInit {

  folio!: any;
  codigos!: any;
  descripcion!:any;
  today!: any;
  conceptoDiverso!: any;
  isLoading!: boolean;
    

  fechaMaxima!: any;
  pS1!:any
  pS2!:any
  pS3!:any
  pS4!:any
  pS5!: any
  pS6!:any

  descripciones: any = {
    d1: undefined,
    d2: undefined,
    d3: undefined,
    d4: undefined,
    d5: undefined,
    d6: undefined
  }


    c1!: number
    c2!: number
    c3!: number
    c4!: number
    c5!: number
    c6!: number


  

  constructor(
    private apiListaProducto: ApiListaProductoService,
    private snackBar: MatSnackBar,
    private apiProceso: ApiProcesosService,
    private apiFolio: ApiGeneralDataService
  ) { 
    const date = new Date();
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    this.today = `${year}-${month}-${day}`;
    this.fechaMaxima = `${year}-${month}-${day}`;
  }

  responsable = localStorage.getItem('usuario')!;

  ngOnInit(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.getListaProducto();
      this.getFolios();
      this.isLoading = false;
    }, 500);

  }

  reload() {
    window.location.reload();
    this.getFolios();
    
  }

  getFolios() {
    this.apiFolio.getFolio("/PROCESOS").subscribe((a:any) => {
      this.folio = a + 1;
    })
  }

  lastFolio() {
    this.isLoading = true;
    setTimeout(() => {
      this.apiFolio.getFolio("/PROCESOS").subscribe((a:any) => {
        var lastFolio = a;
        this.validateProceso(lastFolio)
      })
      this.isLoading = false;
    }, 500);

 
  }

  validateProceso(lastFolio: any) {

    if (this.folio === lastFolio) {
      window.alert("Este folio ya existe");
    }
   
    else if (this.c1 === 0 || this.c1 === undefined || this.c2 === 0 || this.c2 === undefined) {
      window.alert("Ingresa una cantidad válida");
    }
    else if (this.descripciones.d1 === '' || this.descripciones.d1 === undefined || this.descripciones.d2 === '' || this.descripciones.d2 === undefined ) {
      window.alert("Ingresa un código válido");
    }

    else {

      if (this.c1 && this.c2 != 0 || this.c1 && this.c2 != undefined) {
        this.createProceso("SALIDA", this.c1 * -1, this.pS1, this.descripciones.d1);
        this.createProceso("ENTRADA",this.c2, this.pS2, this.descripciones.d2);
      }

      if (this.c3 && this.c4 != 0 || this.c3 && this.c4 != undefined) {
        this.createProceso("SALIDA", this.c3 * -1, this.pS3, this.descripciones.d3);
        this.createProceso("ENTRADA",this.c4,this.pS4,this.descripciones.d4);
      }

      if (this.c5 && this.c6 != 0 || this.c5 && this.c6 != undefined) {
        this.createProceso("SALIDA", this.c5 * -1, this.pS5, this.descripciones.d5);
        this.createProceso("ENTRADA",this.c6,this.pS6,this.descripciones.d6);
      }

    }

  }

  createProceso(entradaSalida: string, cantidad: number, codigo: number, concepto: string) {

    const nuevoProceso : Procesos = {
      TipoDoc: 'PROCESOS',
      Fecha: this.today.toString(),
      Folio: this.folio,
      EntradaSalida: entradaSalida,
      Cantidad: cantidad,
      Codigo: this.codigos[(codigo - 1)].codigo,
      Concepto: concepto,
      ConceptoDiverso: this.conceptoDiverso,
      Estado: "ACTIVA",
      Responsable: this.responsable,
      
    }


   this.addProceso(nuevoProceso);

  }

  addProceso(nuevoProceso: Procesos) {

    this.apiProceso.addProcesos(nuevoProceso).subscribe(response => {
      if(response.exito === 1) {
          window.alert("Nota registrada")
        }
      else if (response.exito === 0) {
          window.alert("Ocurrió un error, contacta soporte")}
  })

  }



  getListaProducto() {
    this.apiListaProducto.getListaProductos().subscribe((data: any)=> {
      this.codigos = data;

    })
  }

  onSelected(id: any, value: number) {
    
    
    this.apiListaProducto.getListaProductos().subscribe((desc: any)=> {
      if (Number(id) == 0) {
        this.descripcion = ['']
      }
      else {
        this.descripcion = desc.filter((codigo: any) => codigo.id === Number(id));
        this.evaluateCode(value,this.descripcion);
      }
    })
  }

  evaluateCode(value: number, data: any) {
    var d;
    var concepto;
    for (d of data) {
      concepto = d.descripcion
    }

    switch(value) {
      case 1: {
        this.descripciones.d1 = concepto
        break;
      }
      case 2: {
        this.descripciones.d2 = concepto
        break;
      }
      case 3: {
        this.descripciones.d3 = concepto
        break;
      }
      case 4: {
        this.descripciones.d4 = concepto
        break;
      }
      case 5: {
        this.descripciones.d5 = concepto
        break;
      }
      case 6: {
        this.descripciones.d6 = concepto
        break;
      }
      
    }
  }


  canExit() {
    if (this.pS2 || this.pS1 || this.pS3 || this.pS4 || this.pS5 || this.pS6 || this.c1 || this.c2
      || this.c3 || this.c4 || this.c5 || this.c6 ) {
        return confirm("La información de la página se perderá, asegurate de guardar la información antes de salir");
    }else {
      return true;
    }
  }



}
