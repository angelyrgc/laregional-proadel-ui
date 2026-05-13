import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosabonodineroComponent } from './movimientosabonodinero.component';

describe('MovimientosabonodineroComponent', () => {
  let component: MovimientosabonodineroComponent;
  let fixture: ComponentFixture<MovimientosabonodineroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientosabonodineroComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosabonodineroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
