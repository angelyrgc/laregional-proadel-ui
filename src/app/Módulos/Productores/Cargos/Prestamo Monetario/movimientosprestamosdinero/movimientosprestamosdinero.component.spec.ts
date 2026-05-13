import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosprestamosdineroComponent } from './movimientosprestamosdinero.component';

describe('MovimientosprestamosdineroComponent', () => {
  let component: MovimientosprestamosdineroComponent;
  let fixture: ComponentFixture<MovimientosprestamosdineroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosprestamosdineroComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosprestamosdineroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
