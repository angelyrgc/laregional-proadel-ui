import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosdevventaComponent } from './movimientosdevventa.component';

describe('MovimientosdevventaComponent', () => {
  let component: MovimientosdevventaComponent;
  let fixture: ComponentFixture<MovimientosdevventaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosdevventaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosdevventaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
