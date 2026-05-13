import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosprestamosComponent } from './movimientosprestamos.component';

describe('MovimientosprestamosComponent', () => {
  let component: MovimientosprestamosComponent;
  let fixture: ComponentFixture<MovimientosprestamosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosprestamosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosprestamosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
