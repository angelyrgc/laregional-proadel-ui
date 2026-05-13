import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivedialogComponent } from './activedialog.component';

describe('ActivedialogComponent', () => {
  let component: ActivedialogComponent;
  let fixture: ComponentFixture<ActivedialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ActivedialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActivedialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
