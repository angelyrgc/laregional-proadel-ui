import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorteFechaInicialDialogComponent } from './corte-fecha-inicial-dialog.component';

describe('CorteFechaInicialDialogComponent', () => {
  let component: CorteFechaInicialDialogComponent;
  let fixture: ComponentFixture<CorteFechaInicialDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CorteFechaInicialDialogComponent]
    });
    fixture = TestBed.createComponent(CorteFechaInicialDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
