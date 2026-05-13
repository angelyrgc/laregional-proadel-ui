import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyPrestatarioComponent } from './modify-prestatario.component';

describe('ModifyPrestatarioComponent', () => {
  let component: ModifyPrestatarioComponent;
  let fixture: ComponentFixture<ModifyPrestatarioComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifyPrestatarioComponent]
    });
    fixture = TestBed.createComponent(ModifyPrestatarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
