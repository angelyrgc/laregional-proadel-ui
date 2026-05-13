import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyClienteDialogComponent } from './modify-cliente-dialog.component';

describe('ModifyClienteDialogComponent', () => {
  let component: ModifyClienteDialogComponent;
  let fixture: ComponentFixture<ModifyClienteDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifyClienteDialogComponent]
    });
    fixture = TestBed.createComponent(ModifyClienteDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
