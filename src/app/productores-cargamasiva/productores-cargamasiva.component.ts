import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ApiGeneralDataService } from '../services/api-general-data.service';
import { Compras } from '../models/compras';
import { EBoleta } from '../models/eboleta';
import { Transporte } from '../models/transporte';
import { EboletaComponent } from '../Módulos/Proveedores/E-Boleta/eboleta.component';
import { forkJoin } from 'rxjs';
import * as XLSX from 'xlsx';
import { ApiComprasService } from '../services/api-compras.service';
import { ApiEBoletaService } from '../services/api-eboleta.service';
import { ApiTransporteService } from '../services/api-transporte.service';
import { CargaMasiva } from '../models/cargamasiva';
import { CargaMasivaInsumoCredito } from '../models/cargamasivainsumocredito';

@Component({
    selector: 'app-productores-cargamasiva',
    templateUrl: './productores-cargamasiva.component.html',
    styleUrls: ['./productores-cargamasiva.component.scss'],
    standalone: false
})
export class ProductoresCargamasivaComponent {

  constructor(private upload: ApiGeneralDataService, private apiFolio: ApiGeneralDataService) {

    const date = new Date();
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    this.today = `${day}/${month}/${year}`;
    
  }
  public isLoading!:boolean;
  public file!: string;
  public uploadedData!: any;
  public isUploaded: boolean = false;
  public columnas: any[] = ['numero','folio','fecha','productor','codigo','cantidad','precio']
  private modulo: any[] = ['/INSUMOCRÉDITO'];
  private today: string;
  private archivo!: string;


  ngOnInit(): void {
    
  }

  onFileChange(event: any) {
   
   
    if(event.target.files.length > 0) {
      this.archivo = event.target.files[0];
      
  
    }
  }


  uploadFile() {
    
    this.isLoading = true;
    const formData = new FormData();
    formData.append('file', this.archivo);
  
    this.upload.uploadProductorFile(formData)
      .subscribe(res => {
        if (res.exito === 1) {
          this.getData(res.data);
          this.isLoading = false;
         
      }
        else if (res.exito === 0) {
          window.alert(res.mensaje);
          this.isLoading = false;
        }
      });
  }


  getData(notFound: any) {

    
    this.isUploaded = true;
    this.upload.getProductoresUploadFile().subscribe(res => {
      this.uploadedData = res.data;
     console.log(this.uploadedData)
      if (notFound === null) {
        window.alert("Algunas notas contienen códigos que no existen, porfavor revisa el reporte para corregir y subir de nuevo estas notas.");
        this.downloadReport(notFound);
        this.isLoading = false;

     }

      if (res.exito === 1) {
        this.isLoading = false;
        window.alert("Porfavor verifica que la información este correcta, una vez que estes seguro, da click en el botón de confirmar para crear las notas");
        this.isLoading = false;
      }
      else {
        window.alert(res.mensaje);
        this.isLoading = false;
      }
    })
  }


  seleccionarFila(event: MouseEvent, elemento: any) {
    const filas = document.querySelectorAll('.fila-seleccionada');
    filas.forEach(fila => fila.classList.remove('fila-seleccionada'));
    
    const celda = event.target as HTMLElement;
    if (celda.tagName === 'TD') {
      const celdas = celda.parentElement?.querySelectorAll('td');
      celdas?.forEach(celda => celda.classList.add('fila-seleccionada'));
    }

  }

  async confirmarDatos() {

    this.isLoading = true;
    var today = this.today.toString();
    var folios: number[] = [];

    if (this.uploadedData.length != 0) {

    for (let j= 0; j < this.modulo.length; j++) {
      await this.apiFolio.getFolio('/INSUMOCRÉDITO').toPromise().then((a: any) => {
        folios[j] = a + 1;
        
      })
    
    }

    for (let i = 0; i < this.uploadedData.length; i++) {
     
      const cargaMasiva : CargaMasivaInsumoCredito = {
        Id: this.uploadedData[i].folio,
        Folio: folios[0] + i,
        Cliente: this.uploadedData[i].productor,
        Cantidad: this.uploadedData[i].cantidad,
        Codigo: this.uploadedData[i].codigo,
        Concepto: this.uploadedData[i].concepto,
        Precio: this.uploadedData[i].precio,
        LastRow: this.uploadedData[i].lastRow,
      }

      console.log(cargaMasiva);

      this.saveCredito(cargaMasiva);
  }

    this.apiFolio.clearDataProductores().subscribe(response => {
      if (response.exito === 1) {
        window.alert("Información Registrada")
        this.isLoading = false;
      }
      
      
    })



  }

  else {
    this.isLoading = false;
    window.alert("No hay datos a registrar");
  }
    

  }


  newData() {

    this.isLoading = true;
    this.apiFolio.clearDataProductores().subscribe(response => {
      if (response.exito === 1) {
       this.isLoading = false;
       window.location.reload();
      }

      else {
        window.alert("Ocurrió un error")
        this.isLoading = false;
      }
    })
    
  }


  saveCredito(cargaMasiva: CargaMasivaInsumoCredito) {
  
    
    this.apiFolio.saveCargaMasivaInsumoCredito(cargaMasiva).subscribe(results => {
      console.log(results.exito);
     
    });
  }
  

  generarReporte(compra: Compras, boleta: EBoleta, transporte: Transporte) {

    const wb: XLSX.WorkBook = XLSX.utils.book_new();

    // Sección de Compras
    const wsCompra: XLSX.WorkSheet = XLSX.utils.json_to_sheet([compra]);
    XLSX.utils.book_append_sheet(wb, wsCompra, 'Compra');

    // Sección de Boleta de Entrada
    const wsBoleta: XLSX.WorkSheet = XLSX.utils.json_to_sheet([boleta]);
    XLSX.utils.book_append_sheet(wb, wsBoleta, 'Boleta de Entrada');

    // Sección de Transporte
    const wsTransporte: XLSX.WorkSheet = XLSX.utils.json_to_sheet([transporte]);
    XLSX.utils.book_append_sheet(wb, wsTransporte, 'Transporte');

    // Guardar y descargar el archivo
    XLSX.writeFile(wb, 'reporte.xlsx');


  }


  downloadFile() {
    this.apiFolio.downloadTemplate().subscribe(data => {
      const blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'plantilla.xlsx';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  downloadReport(data: any) {

    const blob = new Blob([data.join('\n')], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    const anchor = document.createElement('a');
    anchor.download = 'datos.txt';
    anchor.href = url;
    anchor.click();

    window.URL.revokeObjectURL(url);
  }

  }


