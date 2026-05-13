
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})


export class LocalStorageService {
    
    
constructor() {}

  saveData(key: string, value: any) {
    let body = JSON.stringify(value);
    localStorage.setItem(key,body);
  }

  removeData(key: string) {
    localStorage.removeItem(key);
  }

}