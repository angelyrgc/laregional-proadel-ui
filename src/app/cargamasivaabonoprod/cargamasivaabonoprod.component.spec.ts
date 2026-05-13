import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CargamasivaabonoprodComponent } from './cargamasivaabonoprod.component';

describe('CargamasivaabonoprodComponent', () => {
  let component: CargamasivaabonoprodComponent;
  let fixture: ComponentFixture<CargamasivaabonoprodComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CargamasivaabonoprodComponent]
    });
    fixture = TestBed.createComponent(CargamasivaabonoprodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
