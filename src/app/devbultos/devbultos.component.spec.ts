import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevbultosComponent } from './devbultos.component';

describe('DevbultosComponent', () => {
  let component: DevbultosComponent;
  let fixture: ComponentFixture<DevbultosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DevbultosComponent]
    });
    fixture = TestBed.createComponent(DevbultosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
