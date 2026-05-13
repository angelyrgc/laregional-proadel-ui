import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientoseboletaComponent } from './movimientoseboleta.component';

describe('MovimientoseboletaComponent', () => {
  let component: MovimientoseboletaComponent;
  let fixture: ComponentFixture<MovimientoseboletaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientoseboletaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientoseboletaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
