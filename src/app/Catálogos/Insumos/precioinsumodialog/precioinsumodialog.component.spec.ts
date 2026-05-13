import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrecioinsumodialogComponent } from './precioinsumodialog.component';

describe('PrecioinsumodialogComponent', () => {
  let component: PrecioinsumodialogComponent;
  let fixture: ComponentFixture<PrecioinsumodialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrecioinsumodialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrecioinsumodialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
