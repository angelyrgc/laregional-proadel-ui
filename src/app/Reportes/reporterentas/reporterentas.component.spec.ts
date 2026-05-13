import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporterentasComponent } from './reporterentas.component';

describe('ReporterentasComponent', () => {
  let component: ReporterentasComponent;
  let fixture: ComponentFixture<ReporterentasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporterentasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporterentasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
