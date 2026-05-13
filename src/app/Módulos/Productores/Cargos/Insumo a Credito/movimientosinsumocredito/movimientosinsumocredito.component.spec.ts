import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosinsumocreditoComponent } from './movimientosinsumocredito.component';

describe('MovimientosinsumocreditoComponent', () => {
  let component: MovimientosinsumocreditoComponent;
  let fixture: ComponentFixture<MovimientosinsumocreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosinsumocreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosinsumocreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
