import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientoscontadoComponent } from './movimientoscontado.component';

describe('MovimientoscontadoComponent', () => {
  let component: MovimientoscontadoComponent;
  let fixture: ComponentFixture<MovimientoscontadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientoscontadoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientoscontadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
