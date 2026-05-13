import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientospagotransporteComponent } from './movimientospagotransporte.component';

describe('MovimientospagotransporteComponent', () => {
  let component: MovimientospagotransporteComponent;
  let fixture: ComponentFixture<MovimientospagotransporteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientospagotransporteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientospagotransporteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
