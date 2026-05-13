import { Component, OnInit, Inject } from '@angular/core';
import { SaldototalService } from '../services/saldototal.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
    selector: 'app-saldototaldialog',
    templateUrl: './saldototaldialog.component.html',
    styleUrls: ['./saldototaldialog.component.scss'],
    standalone: false
})
export class SaldototaldialogComponent implements OnInit {

  constructor(
    public dialogRef : MatDialogRef<SaldototaldialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public saldo: SaldototalService
    
  ) {
    
  }

 // public saldoTotal = this.saldo.saldoTotal;
  ngOnInit(): void {
  //  console.log(this.saldo.saldoTotal);
  }

  close() {
    this.dialogRef.close();
  }

}
