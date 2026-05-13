import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyProductorComponent } from './modify-productor.component';

describe('ModifyProductorComponent', () => {
  let component: ModifyProductorComponent;
  let fixture: ComponentFixture<ModifyProductorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifyProductorComponent]
    });
    fixture = TestBed.createComponent(ModifyProductorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
