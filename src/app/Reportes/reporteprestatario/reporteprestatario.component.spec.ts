import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteprestatarioComponent } from './reporteprestatario.component';

describe('ReporteprestatarioComponent', () => {
  let component: ReporteprestatarioComponent;
  let fixture: ComponentFixture<ReporteprestatarioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteprestatarioComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteprestatarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
