import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';


@Component({
    selector: 'app-deletecredito',
    templateUrl: './deletecredito.component.html',
    styleUrls: ['./deletecredito.component.scss'],
    standalone: false
})
export class DeletecreditoComponent  {

  folio!: number;
  isLoading!: boolean;
  cancelCode!: boolean;
  code!: number;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialogRef : MatDialogRef<DeletecreditoComponent>,
    
    
  ) { }

   ngOnInit(): void {

    this.cancelCode = this.data.tipoNota;
    console.log(this.cancelCode)
  }

  deleteFolio() {
    if (this.cancelCode == true && this.code != 2580) {
      this.dialogRef.close(2);
    }
   else {
    this.dialogRef.close(1)
   }
    
  }

  close() {
    this.dialogRef.close(0);
  }

}


