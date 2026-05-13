import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaproductoresComponent } from './listaproductores.component';

describe('ListaproductoresComponent', () => {
  let component: ListaproductoresComponent;
  let fixture: ComponentFixture<ListaproductoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListaproductoresComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaproductoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
