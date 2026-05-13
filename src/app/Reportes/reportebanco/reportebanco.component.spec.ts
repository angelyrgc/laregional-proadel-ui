import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportebancoComponent } from './reportebanco.component';

describe('ReportebancoComponent', () => {
  let component: ReportebancoComponent;
  let fixture: ComponentFixture<ReportebancoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportebancoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportebancoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
