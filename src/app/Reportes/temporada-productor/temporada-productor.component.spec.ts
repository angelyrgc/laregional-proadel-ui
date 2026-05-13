import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemporadaProductorComponent } from './temporada-productor.component';

describe('TemporadaProductorComponent', () => {
  let component: TemporadaProductorComponent;
  let fixture: ComponentFixture<TemporadaProductorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TemporadaProductorComponent]
    });
    fixture = TestBed.createComponent(TemporadaProductorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
