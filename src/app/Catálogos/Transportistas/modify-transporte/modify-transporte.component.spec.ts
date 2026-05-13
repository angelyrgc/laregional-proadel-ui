import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyTransporteComponent } from './modify-transporte.component';

describe('ModifyTransporteComponent', () => {
  let component: ModifyTransporteComponent;
  let fixture: ComponentFixture<ModifyTransporteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifyTransporteComponent]
    });
    fixture = TestBed.createComponent(ModifyTransporteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
