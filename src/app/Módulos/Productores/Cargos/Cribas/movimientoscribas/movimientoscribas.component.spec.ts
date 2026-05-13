import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientoscribasComponent } from './movimientoscribas.component';

describe('MovimientoscribasComponent', () => {
  let component: MovimientoscribasComponent;
  let fixture: ComponentFixture<MovimientoscribasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovimientoscribasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientoscribasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
