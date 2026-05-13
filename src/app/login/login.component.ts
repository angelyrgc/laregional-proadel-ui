import { Component, OnInit } from '@angular/core';
import { ApiUsuarioService } from '../services/api-usuario.service';
import {FormGroup, FormBuilder} from "@angular/forms"
import { Route, Router } from '@angular/router';
import { ApiAuthService } from '../services/api-auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: false
})
export class LoginComponent implements OnInit {

  public list: any[] | undefined;
  public loginForm!: FormGroup;
  public usuario!: string;
  public contrasena!: string;
  date = new Date().toISOString().slice(0, 10);
  isLoading: boolean = false;
  mostrarContrasena = false;
 

  constructor(
    public apiUsuario: ApiAuthService, 
    private router: Router,
    private apiAuthService: ApiAuthService
  ) { 
    
    if (this.apiAuthService.usuarioData) {
      
      this.router.navigate(['/'])
      
    }

    
  }

  ngOnInit(): void {

    
   
  }



  login() {
    this.isLoading = true;
    
    setTimeout(() => {

      this.apiUsuario.login(this.usuario, this.contrasena).subscribe(response => {
        if(response.exito === 1) {
        
          this.router.navigate(['/inicio']);  
          this.isLoading = false;
         
        }
        else {
         
          this.isLoading = false;
          window.alert(response.mensaje);
         
        }
        
  
        
        
      });

    }, 300);
    
    
  }

  ayuda () {
    this.isLoading = true;
    setTimeout(() => {
      const destinatario = 'proadeladmon@gmail.com';
      const subject = 'PROBLEMAS CON MI CUENTA';
      const body = 'Hola! Estoy teniendo problemas para ingresar a mi cuenta';
  
      const mailtoLink = `mailto:${destinatario}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(mailtoLink);
      this.isLoading = false;
    }, 500);
   
  }


}
