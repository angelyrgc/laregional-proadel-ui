import { Component } from '@angular/core';
import { CargaMasiva } from '../models/cargamasiva';
import { Compras } from '../models/compras';
import { EBoleta } from '../models/eboleta';
import { Transporte } from '../models/transporte';
import { ApiGeneralDataService } from '../services/api-general-data.service';
import * as XLSX from 'xlsx';

@Component({
    selector: 'app-cargamasivabancos',
    templateUrl: './cargamasivabancos.component.html',
    styleUrls: ['./cargamasivabancos.component.scss'],
    standalone: false
})
export class CargamasivabancosComponent {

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
  public columnas: any[] = ['numero','folio','banco','fecha','depositoRetiro','tipoPago','monto','codigo','formaPago','concepto']
  private modulo: any[] = ['/COMPRAS','/EBOLETA','/CRÉDITO'];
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
   
    this.upload.uploadFileBancos(formData)
      .subscribe(res => {
        if (res.exito === 1) {
        this.getData(res.data);
         
         
         
      }
        else if (res.exito === 0) {
          window.alert(res.mensaje);
          this.isLoading = false;
        }
      });
  }


  getData(notFound: any) {

    console.log(notFound)
    this.isUploaded = true;
    this.upload.getUploadFileBancos().subscribe(res => {
      this.uploadedData = res.data;

     if (notFound != null) {
        window.alert("Algunas notas contienen códigos que no existen, porfavor revisa el reporte para corregir y subir de nuevo estas notas.");
        this.downloadReport(notFound);
        this.isLoading = false;

     }

      if (res.exito === 1) {
       console.log(res.exito)
        window.alert("Porfavor verifica que la información este correcta, una vez que estes seguro, da click en el botón de confirmar para crear las notas");
        this.isLoading = false;
      }
      else {
        window.alert("Ocurrió un error, contacta a soporte" + res.mensaje);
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
  await this.apiFolio.saveCargaMasivaBancos().subscribe(results => {
    console.log(results);
     if (results.exito === 1) {
      this.clearUpload();
      window.alert("Información Registrada");
      this.isLoading = false;
     }
     else {
      window.alert(results.mensaje);
     }
  });



  }

  newData() {

    this.isLoading = true;
    this.apiFolio.clearDataBancos().subscribe(response => {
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


  clearUpload() {

    this.isLoading = true;
    this.apiFolio.clearDataBancos().subscribe(response => {
      if (response.exito === 1) {
       this.isLoading = false;
      
      }

      else {
        window.alert("Ocurrió un error")
        this.isLoading = false;
      }
    })
    
  }

  saveCredito() {
  
    
    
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
