import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoraplicarComponent } from './poraplicar.component';

describe('PoraplicarComponent', () => {
  let component: PoraplicarComponent;
  let fixture: ComponentFixture<PoraplicarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PoraplicarComponent]
    });
    fixture = TestBed.createComponent(PoraplicarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
