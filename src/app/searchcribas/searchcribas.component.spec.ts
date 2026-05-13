import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchcribasComponent } from './searchcribas.component';

describe('SearchcribasComponent', () => {
  let component: SearchcribasComponent;
  let fixture: ComponentFixture<SearchcribasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchcribasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchcribasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
