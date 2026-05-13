import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewdialogcontadorComponent } from './newdialogcontador.component';

describe('NewdialogcontadorComponent', () => {
  let component: NewdialogcontadorComponent;
  let fixture: ComponentFixture<NewdialogcontadorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewdialogcontadorComponent]
    });
    fixture = TestBed.createComponent(NewdialogcontadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
