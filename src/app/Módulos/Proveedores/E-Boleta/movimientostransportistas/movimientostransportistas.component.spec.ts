import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientostransportistasComponent } from './movimientostransportistas.component';

describe('MovimientostransportistasComponent', () => {
  let component: MovimientostransportistasComponent;
  let fixture: ComponentFixture<MovimientostransportistasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientostransportistasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientostransportistasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
