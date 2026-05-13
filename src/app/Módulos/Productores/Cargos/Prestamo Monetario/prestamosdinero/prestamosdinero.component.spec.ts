import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrestamosdineroComponent } from './prestamosdinero.component';

describe('PrestamosdineroComponent', () => {
  let component: PrestamosdineroComponent;
  let fixture: ComponentFixture<PrestamosdineroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrestamosdineroComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrestamosdineroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
