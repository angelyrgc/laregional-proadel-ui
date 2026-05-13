import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {
  isOpen = false;

  constructor() { }

  toggle(): boolean {
    this.isOpen = !this.isOpen;
    return this.isOpen;
  }
}