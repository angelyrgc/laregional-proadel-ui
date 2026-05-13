import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorteFechaFinalDialogComponent } from './corte-fecha-final-dialog.component';

describe('CorteFechaFinalDialogComponent', () => {
  let component: CorteFechaFinalDialogComponent;
  let fixture: ComponentFixture<CorteFechaFinalDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CorteFechaFinalDialogComponent]
    });
    fixture = TestBed.createComponent(CorteFechaFinalDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
