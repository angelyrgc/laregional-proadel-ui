import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteutilidadComponent } from './reporteutilidad.component';

describe('ReporteutilidadComponent', () => {
  let component: ReporteutilidadComponent;
  let fixture: ComponentFixture<ReporteutilidadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteutilidadComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteutilidadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
