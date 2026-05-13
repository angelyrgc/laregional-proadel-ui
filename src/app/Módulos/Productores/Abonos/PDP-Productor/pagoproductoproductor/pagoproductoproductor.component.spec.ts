import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagoproductoproductorComponent } from './pagoproductoproductor.component';

describe('PagoproductoproductorComponent', () => {
  let component: PagoproductoproductorComponent;
  let fixture: ComponentFixture<PagoproductoproductorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PagoproductoproductorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagoproductoproductorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
