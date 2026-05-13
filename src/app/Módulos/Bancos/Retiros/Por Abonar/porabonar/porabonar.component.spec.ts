import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PorabonarComponent } from './porabonar.component';

describe('PorabonarComponent', () => {
  let component: PorabonarComponent;
  let fixture: ComponentFixture<PorabonarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PorabonarComponent]
    });
    fixture = TestBed.createComponent(PorabonarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
