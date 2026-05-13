import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DestinosclientesComponent } from './destinosclientes.component';

describe('DestinosclientesComponent', () => {
  let component: DestinosclientesComponent;
  let fixture: ComponentFixture<DestinosclientesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DestinosclientesComponent]
    });
    fixture = TestBed.createComponent(DestinosclientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
