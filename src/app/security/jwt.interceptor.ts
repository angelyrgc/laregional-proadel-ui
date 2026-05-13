import { Injectable } from "@angular/core"
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpHeaders } from "@angular/common/http"
import { ApiAuthService } from "../services/api-auth.service"
import { Observable } from "rxjs";

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

    constructor(private apiAuthService: ApiAuthService) {

    }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
       
        let token = localStorage.getItem('token')!;

        if (token) {
            request = request.clone({
               setHeaders: {
                Authorization: `Bearer ${token}`
               }
                
            });
        }

        return next.handle(request);
    }
}