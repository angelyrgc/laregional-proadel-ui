import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogoproductoresComponent } from './catalogoproductores.component';

describe('CatalogoproductoresComponent', () => {
  let component: CatalogoproductoresComponent;
  let fixture: ComponentFixture<CatalogoproductoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CatalogoproductoresComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatalogoproductoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
