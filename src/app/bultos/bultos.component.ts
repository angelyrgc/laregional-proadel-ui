import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from "@angular/material/dialog";


@Component({
    selector: 'app-bultos',
    templateUrl: './bultos.component.html',
    styleUrls: ['./bultos.component.scss'],
    standalone: false
})
export class BultosComponent implements OnInit {

  public bultos!: string;

  constructor(
    public dialogRef : MatDialogRef<BultosComponent>
  ) { }

  ngOnInit(): void {

  }

  close() {
    this.dialogRef.close();
  }

  print() {
    if(this.bultos === undefined) {
      
      this.dialogRef.close(0)
    } 
    else {
      this.dialogRef.close(this.bultos);

    }

      }


  

}
