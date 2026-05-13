import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosdevinsumoComponent } from './movimientosdevinsumo.component';

describe('MovimientosdevinsumoComponent', () => {
  let component: MovimientosdevinsumoComponent;
  let fixture: ComponentFixture<MovimientosdevinsumoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosdevinsumoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosdevinsumoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
