import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchrentasComponent } from './searchrentas.component';

describe('SearchrentasComponent', () => {
  let component: SearchrentasComponent;
  let fixture: ComponentFixture<SearchrentasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchrentasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchrentasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
