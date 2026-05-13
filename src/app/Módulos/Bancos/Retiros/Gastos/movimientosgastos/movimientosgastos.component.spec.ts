import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosgastosComponent } from './movimientosgastos.component';

describe('MovimientosgastosComponent', () => {
  let component: MovimientosgastosComponent;
  let fixture: ComponentFixture<MovimientosgastosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosgastosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosgastosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
