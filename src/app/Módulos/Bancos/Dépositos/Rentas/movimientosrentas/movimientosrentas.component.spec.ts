import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosrentasComponent } from './movimientosrentas.component';

describe('MovimientosrentasComponent', () => {
  let component: MovimientosrentasComponent;
  let fixture: ComponentFixture<MovimientosrentasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosrentasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosrentasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
