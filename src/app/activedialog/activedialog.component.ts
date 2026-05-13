import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { InhabilitarService } from '../services/inhabilitar.service';

@Component({
    selector: 'app-activedialog',
    templateUrl: './activedialog.component.html',
    styleUrls: ['./activedialog.component.scss'],
    standalone: false
})
export class ActivedialogComponent implements OnInit {

  constructor(
    public inactive : InhabilitarService,
    public dialogRef : MatDialogRef<ActivedialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    ) { }

    public lista: any;
  //  public catalogo = this.inactive.catalogo; // URL del catálogo
    public codigo!: string; // Valor seleccionado
  //  public listaCatalogo = this.inactive.listaCatalogo;
    

  ngOnInit(): void {

   

  }

  inhabilitar() {

  

    this.inactive.activeCode(this.codigo, this.data.title).subscribe(response => {
      if(response.exito === 1) {
        this.dialogRef.close();
        window.alert("Código Habilitado");
    }
    })
  }

  close() {

    this.dialogRef.close();

  }


}
