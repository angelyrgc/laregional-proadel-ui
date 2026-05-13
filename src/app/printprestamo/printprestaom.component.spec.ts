import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintprestamoComponent } from './printprestamo.component';

describe('PrintprestamoComponent', () => {
  let component: PrintprestamoComponent;
  let fixture: ComponentFixture<PrintprestamoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrintprestamoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrintprestamoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
