import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogocontadoresComponent } from './catalogocontadores.component';

describe('CatalogocontadoresComponent', () => {
  let component: CatalogocontadoresComponent;
  let fixture: ComponentFixture<CatalogocontadoresComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CatalogocontadoresComponent]
    });
    fixture = TestBed.createComponent(CatalogocontadoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
