import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevventaComponent } from './devventa.component';

describe('DevventaComponent', () => {
  let component: DevventaComponent;
  let fixture: ComponentFixture<DevventaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DevventaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DevventaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
