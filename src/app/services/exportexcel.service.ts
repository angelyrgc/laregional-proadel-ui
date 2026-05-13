import { Injectable } from '@angular/core';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';

@Injectable({
  providedIn: 'root'
})
export class ExportexcelService {

  constructor() { }

 exportExcel(element: HTMLElement| null, sheetName: string, workBookName: string) {

    
   const workSheet: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);

    const workBook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workBook, workSheet, sheetName);
    XLSX.writeFile(workBook, (workBookName + ".xlsx"),{type: 'binary'});

  }






  exportExcelConcentrado(element: any, sheetName: string, workBookName: string) {

    
    const workSheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(element);
    
    const workBook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workBook, workSheet, sheetName);
    
    XLSX.writeFile(workBook, (workBookName + ".xlsx"),{type: 'binary'});

  }



  exportExcelX(estadoCuenta: HTMLElement| null, element: any, sheetName: string, workBookName: string) {

    
    const workSheet: XLSX.WorkSheet = XLSX.utils.table_to_sheet(estadoCuenta);
    
    const workBook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workBook, workSheet, sheetName);
    XLSX.utils.sheet_add_json(workBook.Sheets[sheetName], element, {skipHeader: false, origin: 'A6'});
    XLSX.writeFile(workBook, (workBookName + ".xlsx"),{type: 'binary'});

  }

  exportPDF(element: any) {
    let newWindow = window.open("");
    
    if (element && newWindow) {
    
      // Crear una hoja de estilo CSS con las reglas que deseas aplicar a la tabla
      let style = `
        <style>
          table {
            border-collapse: collapse;
            width: 100%;
          }
          th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
          }
          th {
           
              border: 1px solid #dee2e6;
              text-align: center;
              border-radius: 5px;
              font-size: 14px;
          }
          td {
            text-align: center;
            border: 1px solid #dee2e6;
          }

        </style>
      `;
      
      // Agregar un enlace a la hoja de estilo en el head de la nueva ventana
      newWindow.document.write(`<html><head>${style}</head><body>`);
      
      // Escribir el HTML de la tabla en el documento utilizando el método document.write
      newWindow.document.write(element.outerHTML);
      
      // Cerrar el documento utilizando el método document.close
      newWindow.document.write('</body></html>');
      newWindow.document.close();
      
      // Agregar una pequeña espera antes de imprimir la ventana
      setTimeout(() => {
        newWindow?.print();
        newWindow?.close();
      }, 100);
    } 
    else {
      window.alert("No existen datos");
    }
  }


  }


