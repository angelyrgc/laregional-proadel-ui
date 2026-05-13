import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbonodineroComponent } from './abonodinero.component';

describe('AbonodineroComponent', () => {
  let component: AbonodineroComponent;
  let fixture: ComponentFixture<AbonodineroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AbonodineroComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbonodineroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
