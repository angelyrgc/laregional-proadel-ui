import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BultosComponent } from './bultos.component';

describe('BultosComponent', () => {
  let component: BultosComponent;
  let fixture: ComponentFixture<BultosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BultosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BultosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
