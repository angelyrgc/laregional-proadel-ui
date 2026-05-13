import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientospagoproveedoresComponent } from './movimientospagoproveedores.component';

describe('MovimientospagoproveedoresComponent', () => {
  let component: MovimientospagoproveedoresComponent;
  let fixture: ComponentFixture<MovimientospagoproveedoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientospagoproveedoresComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientospagoproveedoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
