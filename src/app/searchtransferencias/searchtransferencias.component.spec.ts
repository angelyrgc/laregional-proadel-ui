import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchtransferenciasComponent } from './searchtransferencias.component';

describe('SearchtransferenciasComponent', () => {
  let component: SearchtransferenciasComponent;
  let fixture: ComponentFixture<SearchtransferenciasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchtransferenciasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchtransferenciasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
