import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogoManiobrasComponent } from './catalogo-maniobras.component';

describe('CatalogoManiobrasComponent', () => {
  let component: CatalogoManiobrasComponent;
  let fixture: ComponentFixture<CatalogoManiobrasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CatalogoManiobrasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatalogoManiobrasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
