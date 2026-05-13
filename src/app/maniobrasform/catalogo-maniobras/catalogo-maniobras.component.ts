import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiCatalogoManiobrasService } from 'src/app/services/api-catalogo-maniobras.service';
import { ApiManiobrasService } from 'src/app/services/api-maniobras.service';
import { ModifyManiobrasDialog } from '../../Catálogos/Productos/modifymaniobrasdialog/modifymaniobrasdialog.component';

@Component({
    selector: 'app-catalogo-maniobras',
    templateUrl: './catalogo-maniobras.component.html',
    styleUrls: ['./catalogo-maniobras.component.scss'],
    standalone: false
})
export class CatalogoManiobrasComponent implements OnInit {

  public list!:any[]
  public columnas: any[] = ['codigo','descripcion','precioCarga','precioDescarga','precioCargaDescarga']

  constructor(
    private apiManiobras : ApiCatalogoManiobrasService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    
    this.getManiobras();
  }


  getManiobras() {  
    this.apiManiobras.getCatalogoManiobras().subscribe((res : any) => {
      this.list = res;
    })
    
  }

  openModify() {
    const dialogModifyManiobra = this.dialog.open(ModifyManiobrasDialog, {
      width: '300'
    });
    dialogModifyManiobra.afterClosed().subscribe(result => {
      this.getManiobras();
      
    })
  }



}