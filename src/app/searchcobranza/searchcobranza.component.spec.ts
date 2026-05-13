import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchcobranzaComponent } from './searchcobranza.component';

describe('SearchcobranzaComponent', () => {
  let component: SearchcobranzaComponent;
  let fixture: ComponentFixture<SearchcobranzaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchcobranzaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchcobranzaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
