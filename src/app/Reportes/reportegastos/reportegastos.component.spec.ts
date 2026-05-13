import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportegastosComponent } from './reportegastos.component';

describe('ReportegastosComponent', () => {
  let component: ReportegastosComponent;
  let fixture: ComponentFixture<ReportegastosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportegastosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportegastosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
