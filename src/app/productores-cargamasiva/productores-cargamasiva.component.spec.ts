import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductoresCargamasivaComponent } from './productores-cargamasiva.component';

describe('ProductoresCargamasivaComponent', () => {
  let component: ProductoresCargamasivaComponent;
  let fixture: ComponentFixture<ProductoresCargamasivaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProductoresCargamasivaComponent]
    });
    fixture = TestBed.createComponent(ProductoresCargamasivaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
