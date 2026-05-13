import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchporaplicarComponent } from './searchporaplicar.component';

describe('SearchporaplicarComponent', () => {
  let component: SearchporaplicarComponent;
  let fixture: ComponentFixture<SearchporaplicarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SearchporaplicarComponent]
    });
    fixture = TestBed.createComponent(SearchporaplicarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
