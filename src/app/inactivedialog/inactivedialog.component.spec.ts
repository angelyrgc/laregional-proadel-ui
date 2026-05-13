import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InactivedialogComponent } from './inactivedialog.component';

describe('InactivedialogComponent', () => {
  let component: InactivedialogComponent;
  let fixture: ComponentFixture<InactivedialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InactivedialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InactivedialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
