import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManiobrasformComponent } from './maniobrasform.component';

describe('ManiobrasformComponent', () => {
  let component: ManiobrasformComponent;
  let fixture: ComponentFixture<ManiobrasformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManiobrasformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManiobrasformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
