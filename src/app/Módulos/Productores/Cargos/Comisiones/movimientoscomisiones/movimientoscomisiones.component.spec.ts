import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientoscomisionesComponent } from './movimientoscomisiones.component';

describe('MovimientoscomisionesComponent', () => {
  let component: MovimientoscomisionesComponent;
  let fixture: ComponentFixture<MovimientoscomisionesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientoscomisionesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientoscomisionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
