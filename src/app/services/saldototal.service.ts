import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SaldototalService {

  public saldoTotal!: number;
  constructor() { }
}
