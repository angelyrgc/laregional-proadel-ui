import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteinsumoComponent } from './reporteinsumo.component';

describe('ReporteinsumoComponent', () => {
  let component: ReporteinsumoComponent;
  let fixture: ComponentFixture<ReporteinsumoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteinsumoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReporteinsumoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
