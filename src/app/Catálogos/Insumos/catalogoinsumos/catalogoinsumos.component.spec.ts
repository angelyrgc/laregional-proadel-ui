import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogoinsumosComponent } from './catalogoinsumos.component';

describe('CatalogoinsumosComponent', () => {
  let component: CatalogoinsumosComponent;
  let fixture: ComponentFixture<CatalogoinsumosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CatalogoinsumosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatalogoinsumosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
