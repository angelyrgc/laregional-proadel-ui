import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ApiCreditoService } from 'src/app/services/api-credito.service';
import { MatDialogRef } from '@angular/material/dialog';
import {Inject} from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
    selector: 'app-searchboleta',
    templateUrl: './searchboletadialog.component.html',
    standalone: false
})
export class SearchBoletaDialogComponent implements OnInit {

  searchedNote: any;
  folio: any;
  note: any;
isLoading!: boolean;
  
  
  constructor(

    public dialogRef : MatDialogRef<SearchBoletaDialogComponent>,

    
  ) { }

  ngOnInit(): void {
  }

  

    close() {
      this.dialogRef.close();
    }

    search() {
      this.dialogRef.close(this.folio);
    }


}
