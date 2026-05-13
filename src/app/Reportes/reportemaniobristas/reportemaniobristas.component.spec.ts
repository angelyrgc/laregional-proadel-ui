import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportemaniobristasComponent } from './reportemaniobristas.component';

describe('ReportemaniobristasComponent', () => {
  let component: ReportemaniobristasComponent;
  let fixture: ComponentFixture<ReportemaniobristasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportemaniobristasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportemaniobristasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
