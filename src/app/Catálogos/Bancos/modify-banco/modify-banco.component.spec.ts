import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyBancoComponent } from './modify-banco.component';

describe('ModifyBancoComponent', () => {
  let component: ModifyBancoComponent;
  let fixture: ComponentFixture<ModifyBancoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifyBancoComponent]
    });
    fixture = TestBed.createComponent(ModifyBancoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
