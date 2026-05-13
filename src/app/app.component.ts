import { Component, Input } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { ApiAuthService } from './services/api-auth.service';
import { LoadingService } from './services/loading.service';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false
})
export class AppComponent {
  title = 'Proadel';
 // public showComponent = true;
  public showComponent = true;
  public dataLoaded = true;
  isLoading!: boolean;

  constructor(
    private router: Router,
    private apiAuthService: ApiAuthService,
    private loading: LoadingService ) {

     

      this.router.events.subscribe((event) => {
        if (event instanceof NavigationEnd) {

          // Obtener la ruta actual
          const url = this.router.url;
          

          if (url === '/login' || url === '/') {
            this.showComponent = false;
            document.getElementById('body')?.classList.add('login-page');
            
           }
          else {
            this.showComponent = true;
            
            document.getElementById('body')?.classList.remove('login-page');

          }

        }

       

      });


    
    
  
  }

}