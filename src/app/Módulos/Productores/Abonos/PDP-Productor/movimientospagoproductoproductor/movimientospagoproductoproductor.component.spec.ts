import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientospagoproductoproductorComponent } from './movimientospagoproductoproductor.component';

describe('MovimientospagoproductoproductorComponent', () => {
  let component: MovimientospagoproductoproductorComponent;
  let fixture: ComponentFixture<MovimientospagoproductoproductorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientospagoproductoproductorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientospagoproductoproductorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
