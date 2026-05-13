import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ApiCreditoService } from 'src/app/services/api-credito.service';
import { MatDialogRef } from '@angular/material/dialog';
import {Inject} from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
    selector: 'app-searchcredito',
    templateUrl: './searchcredito.component.html',
    styleUrls: ['./searchcredito.component.scss'],
    standalone: false
})
export class SearchcreditoComponent implements OnInit {

  searchedNote: any;
  folio: any;
  note: any;
  isLoading!: boolean;

  @Output() searchedNoteEvent = new EventEmitter<{note: any}>();
  
  constructor(
    private apiCredito: ApiCreditoService,
    public dialogRef : MatDialogRef<SearchcreditoComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
  }

  

    close() {
      this.dialogRef.close();
    }

    search() {
     
      if (this.folio === undefined) {
        this.dialogRef.close("null");
      } else {
        this.dialogRef.close(this.folio);
      }
      
    }


}
