import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CargamasivabancosComponent } from './cargamasivabancos.component';

describe('CargamasivabancosComponent', () => {
  let component: CargamasivabancosComponent;
  let fixture: ComponentFixture<CargamasivabancosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CargamasivabancosComponent]
    });
    fixture = TestBed.createComponent(CargamasivabancosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
