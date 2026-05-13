import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyInsumoComponent } from './modify-insumo.component';

describe('ModifyInsumoComponent', () => {
  let component: ModifyInsumoComponent;
  let fixture: ComponentFixture<ModifyInsumoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifyInsumoComponent]
    });
    fixture = TestBed.createComponent(ModifyInsumoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
