import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosporabonarComponent } from './movimientosporabonar.component';

describe('MovimientosporabonarComponent', () => {
  let component: MovimientosporabonarComponent;
  let fixture: ComponentFixture<MovimientosporabonarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MovimientosporabonarComponent]
    });
    fixture = TestBed.createComponent(MovimientosporabonarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
