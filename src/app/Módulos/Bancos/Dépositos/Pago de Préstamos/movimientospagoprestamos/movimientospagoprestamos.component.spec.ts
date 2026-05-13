import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientospagoprestamosComponent } from './movimientospagoprestamos.component';

describe('MovimientospagoprestamosComponent', () => {
  let component: MovimientospagoprestamosComponent;
  let fixture: ComponentFixture<MovimientospagoprestamosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientospagoprestamosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientospagoprestamosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
