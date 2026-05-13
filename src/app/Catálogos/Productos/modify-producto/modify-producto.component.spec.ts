import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyProductoComponent } from './modify-producto.component';

describe('ModifyProductoComponent', () => {
  let component: ModifyProductoComponent;
  let fixture: ComponentFixture<ModifyProductoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifyProductoComponent]
    });
    fixture = TestBed.createComponent(ModifyProductoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
