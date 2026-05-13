import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagotransporteComponent } from './pagotransporte.component';

describe('PagotransporteComponent', () => {
  let component: PagotransporteComponent;
  let fixture: ComponentFixture<PagotransporteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PagotransporteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagotransporteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
