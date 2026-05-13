import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EboletaComponent } from './eboleta.component';

describe('EboletaComponent', () => {
  let component: EboletaComponent;
  let fixture: ComponentFixture<EboletaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EboletaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EboletaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
