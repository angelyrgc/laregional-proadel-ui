import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConcentradogastosComponent } from './concentradogastos.component';

describe('ConcentradogastosComponent', () => {
  let component: ConcentradogastosComponent;
  let fixture: ComponentFixture<ConcentradogastosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConcentradogastosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConcentradogastosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
