import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevinsumoComponent } from './devinsumo.component';

describe('DevinsumoComponent', () => {
  let component: DevinsumoComponent;
  let fixture: ComponentFixture<DevinsumoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DevinsumoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DevinsumoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
