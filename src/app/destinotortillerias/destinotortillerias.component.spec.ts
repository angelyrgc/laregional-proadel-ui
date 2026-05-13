import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DestinotortilleriasComponent } from './destinotortillerias.component';

describe('DestinotortilleriasComponent', () => {
  let component: DestinotortilleriasComponent;
  let fixture: ComponentFixture<DestinotortilleriasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DestinotortilleriasComponent]
    });
    fixture = TestBed.createComponent(DestinotortilleriasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
