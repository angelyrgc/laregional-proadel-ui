import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagoproductoalmacenComponent } from './pagoproductoalmacen.component';

describe('PagoproductoalmacenComponent', () => {
  let component: PagoproductoalmacenComponent;
  let fixture: ComponentFixture<PagoproductoalmacenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PagoproductoalmacenComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagoproductoalmacenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
