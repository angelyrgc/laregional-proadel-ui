import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportecribasComponent } from './reportecribas.component';

describe('ReportecribasComponent', () => {
  let component: ReportecribasComponent;
  let fixture: ComponentFixture<ReportecribasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReportecribasComponent]
    });
    fixture = TestBed.createComponent(ReportecribasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
