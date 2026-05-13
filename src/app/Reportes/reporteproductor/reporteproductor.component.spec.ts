import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteproductorComponent } from './reporteproductor.component';

describe('ReporteproductorComponent', () => {
  let component: ReporteproductorComponent;
  let fixture: ComponentFixture<ReporteproductorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteproductorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteproductorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
