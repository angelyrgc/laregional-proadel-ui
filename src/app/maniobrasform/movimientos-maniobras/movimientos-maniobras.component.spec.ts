import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosManiobrasComponent } from './movimientos-maniobras.component';

describe('MovimientosManiobrasComponent', () => {
  let component: MovimientosManiobrasComponent;
  let fixture: ComponentFixture<MovimientosManiobrasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosManiobrasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosManiobrasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
