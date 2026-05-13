import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiAuthService } from '../services/api-auth.service';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
    selector: 'app-password-confirmation',
    templateUrl: './password-confirmation.component.html',
    styleUrls: ['./password-confirmation.component.scss'],
    standalone: false
})
export class PasswordConfirmationComponent {
  constructor(
    private dialog: MatDialogRef<PasswordConfirmationComponent>,
    public apiUsuario: ApiAuthService, 
    @Inject(MAT_DIALOG_DATA) public mensaje: string
  ) {}

 

  public list: any[] | undefined;
  public loginForm!: FormGroup;
  public usuario!: string;
  public contrasena!: string;
  date = new Date().toISOString().slice(0, 10);
  isLoading: boolean = false;
  mostrarContrasena = false;


  cerrarDialogo() {
    this.dialog.close(false);
  }

  confirmado() {
    this.login();
    
  }

  login() {
    this.isLoading = true;
    
    setTimeout(() => {

      this.apiUsuario.login(this.usuario, this.contrasena).subscribe(response => {
        if(response.exito === 1) {
        
          this.dialog.close(true);  
          this.isLoading = false;
         
        }
        else {
         
          this.isLoading = false;
          this.dialog.close(false);
          window.alert(response.mensaje);
         
        }
        
  
        
        
      });

    }, 300);
    
    
  }

  



}
