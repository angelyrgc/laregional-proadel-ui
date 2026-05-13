import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevpersonalComponent } from './devpersonal.component';

describe('DevpersonalComponent', () => {
  let component: DevpersonalComponent;
  let fixture: ComponentFixture<DevpersonalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DevpersonalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DevpersonalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
