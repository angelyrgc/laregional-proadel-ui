import { Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'app-nav-bar',
    templateUrl: './nav-bar.component.html',
    styleUrls: ['./nav-bar.component.scss'],
    standalone: false
})



export class NavBarComponent implements OnInit {

  constructor() { }

  responsable!: string;
  

  ngOnInit(): void {  
    this.getUser();
    
  }

  getUser() {
    this.responsable = localStorage.getItem('usuario')!;
  }
  

}
