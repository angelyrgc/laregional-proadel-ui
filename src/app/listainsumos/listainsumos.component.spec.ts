import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListainsumosComponent } from './listainsumos.component';

describe('ListainsumosComponent', () => {
  let component: ListainsumosComponent;
  let fixture: ComponentFixture<ListainsumosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListainsumosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListainsumosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
