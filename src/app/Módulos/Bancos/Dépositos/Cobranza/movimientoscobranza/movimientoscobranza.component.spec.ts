import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientoscobranzaComponent } from './movimientoscobranza.component';

describe('MovimientoscobranzaComponent', () => {
  let component: MovimientoscobranzaComponent;
  let fixture: ComponentFixture<MovimientoscobranzaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientoscobranzaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientoscobranzaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
