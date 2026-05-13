import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteinsumodialogComponent } from './deleteinsumodialog.component';

describe('DeleteinsumodialogComponent', () => {
  let component: DeleteinsumodialogComponent;
  let fixture: ComponentFixture<DeleteinsumodialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeleteinsumodialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteinsumodialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
