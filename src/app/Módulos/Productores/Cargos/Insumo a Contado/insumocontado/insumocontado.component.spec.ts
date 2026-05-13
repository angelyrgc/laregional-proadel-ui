import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsumocontadoComponent } from './insumocontado.component';

describe('InsumocontadoComponent', () => {
  let component: InsumocontadoComponent;
  let fixture: ComponentFixture<InsumocontadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InsumocontadoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InsumocontadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
