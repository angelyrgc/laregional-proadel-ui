import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosprocesosComponent } from './movimientosprocesos.component';

describe('MovimientosprocesosComponent', () => {
  let component: MovimientosprocesosComponent;
  let fixture: ComponentFixture<MovimientosprocesosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosprocesosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosprocesosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
