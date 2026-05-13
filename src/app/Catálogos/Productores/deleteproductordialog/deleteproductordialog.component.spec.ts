import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteproductordialogComponent } from './deleteproductordialog.component';

describe('DeleteproductordialogComponent', () => {
  let component: DeleteproductordialogComponent;
  let fixture: ComponentFixture<DeleteproductordialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeleteproductordialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteproductordialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
