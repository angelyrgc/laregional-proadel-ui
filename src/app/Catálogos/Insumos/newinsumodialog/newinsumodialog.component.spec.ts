import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewinsumodialogComponent } from './newinsumodialog.component';

describe('NewinsumodialogComponent', () => {
  let component: NewinsumodialogComponent;
  let fixture: ComponentFixture<NewinsumodialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewinsumodialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewinsumodialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
