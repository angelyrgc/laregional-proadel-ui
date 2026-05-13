import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientospagoproductoalmacenComponent } from './movimientospagoproductoalmacen.component';

describe('MovimientospagoproductoalmacenComponent', () => {
  let component: MovimientospagoproductoalmacenComponent;
  let fixture: ComponentFixture<MovimientospagoproductoalmacenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientospagoproductoalmacenComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientospagoproductoalmacenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
