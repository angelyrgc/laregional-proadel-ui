import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosporaplicarComponent } from './movimientosporaplicar.component';

describe('MovimientosporaplicarComponent', () => {
  let component: MovimientosporaplicarComponent;
  let fixture: ComponentFixture<MovimientosporaplicarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MovimientosporaplicarComponent]
    });
    fixture = TestBed.createComponent(MovimientosporaplicarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
