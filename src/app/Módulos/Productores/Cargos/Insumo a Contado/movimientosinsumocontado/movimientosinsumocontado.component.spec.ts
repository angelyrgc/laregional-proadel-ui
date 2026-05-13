import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosinsumocontadoComponent } from './movimientosinsumocontado.component';

describe('MovimientosinsumocontadoComponent', () => {
  let component: MovimientosinsumocontadoComponent;
  let fixture: ComponentFixture<MovimientosinsumocontadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosinsumocontadoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosinsumocontadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
