import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportetransportistaComponent } from './reportetransportista.component';

describe('ReportetransportistaComponent', () => {
  let component: ReportetransportistaComponent;
  let fixture: ComponentFixture<ReportetransportistaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportetransportistaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportetransportistaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
