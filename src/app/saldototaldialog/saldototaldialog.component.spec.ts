import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaldototaldialogComponent } from './saldototaldialog.component';

describe('SaldototaldialogComponent', () => {
  let component: SaldototaldialogComponent;
  let fixture: ComponentFixture<SaldototaldialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaldototaldialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaldototaldialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
