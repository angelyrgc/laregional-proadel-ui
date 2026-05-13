import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientoscomprasComponent } from './movimientoscompras.component';

describe('MovimientoscomprasComponent', () => {
  let component: MovimientoscomprasComponent;
  let fixture: ComponentFixture<MovimientoscomprasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientoscomprasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientoscomprasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
