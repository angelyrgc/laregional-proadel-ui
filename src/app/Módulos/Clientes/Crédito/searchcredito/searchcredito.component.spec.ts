import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchcreditoComponent } from './searchcredito.component';

describe('SearchcreditoComponent', () => {
  let component: SearchcreditoComponent;
  let fixture: ComponentFixture<SearchcreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchcreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchcreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
