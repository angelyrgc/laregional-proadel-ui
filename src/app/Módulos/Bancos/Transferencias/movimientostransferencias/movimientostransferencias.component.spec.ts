import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientostransferenciasComponent } from './movimientostransferencias.component';

describe('MovimientostransferenciasComponent', () => {
  let component: MovimientostransferenciasComponent;
  let fixture: ComponentFixture<MovimientostransferenciasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientostransferenciasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientostransferenciasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
