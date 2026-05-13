import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyGastoComponent } from './modify-gasto.component';

describe('ModifyGastoComponent', () => {
  let component: ModifyGastoComponent;
  let fixture: ComponentFixture<ModifyGastoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifyGastoComponent]
    });
    fixture = TestBed.createComponent(ModifyGastoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
