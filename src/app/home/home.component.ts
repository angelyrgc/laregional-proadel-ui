import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    standalone: false
})
export class HomeComponent implements OnInit {

  constructor() { }
  isLoading!: boolean;

  ngOnInit(): void {
  }

  ayuda () {
    this.isLoading = true;
    setTimeout(() => {
      const destinatario = 'proadeladmon@gmail.com';
      const subject = 'TENGO DUDAS SOBRE EL FUNCIONAMIENTO DE PROADEL';
      const body = 'Hola! Estoy teniendo dudas sobre el funcionamiento de PROADEL';
  
      const mailtoLink = `mailto:${destinatario}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(mailtoLink);
      this.isLoading = false;
    }, 500);
   
  }


}
