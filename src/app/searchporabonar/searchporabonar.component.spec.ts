import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchporabonarComponent } from './searchporabonar.component';

describe('SearchporabonarComponent', () => {
  let component: SearchporabonarComponent;
  let fixture: ComponentFixture<SearchporabonarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SearchporabonarComponent]
    });
    fixture = TestBed.createComponent(SearchporabonarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
