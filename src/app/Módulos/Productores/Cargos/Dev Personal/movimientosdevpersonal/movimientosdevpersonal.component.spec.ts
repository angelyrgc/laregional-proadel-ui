import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosdevpersonalComponent } from './movimientosdevpersonal.component';

describe('MovimientosdevpersonalComponent', () => {
  let component: MovimientosdevpersonalComponent;
  let fixture: ComponentFixture<MovimientosdevpersonalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosdevpersonalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosdevpersonalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
