import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletedialogcontadorComponent } from './deletedialogcontador.component';

describe('DeletedialogcontadorComponent', () => {
  let component: DeletedialogcontadorComponent;
  let fixture: ComponentFixture<DeletedialogcontadorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeletedialogcontadorComponent]
    });
    fixture = TestBed.createComponent(DeletedialogcontadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
