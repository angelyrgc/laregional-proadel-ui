import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientoscreditoComponent } from './movimientoscredito.component';

describe('MovimientoscreditoComponent', () => {
  let component: MovimientoscreditoComponent;
  let fixture: ComponentFixture<MovimientoscreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientoscreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientoscreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
