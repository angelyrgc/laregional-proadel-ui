import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchcreditoformComponent } from './searchcreditoform.component';

describe('SearchcreditoformComponent', () => {
  let component: SearchcreditoformComponent;
  let fixture: ComponentFixture<SearchcreditoformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchcreditoformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchcreditoformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
