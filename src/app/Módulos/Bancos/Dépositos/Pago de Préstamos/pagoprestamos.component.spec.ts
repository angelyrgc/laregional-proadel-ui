import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagoprestamosComponent } from './pagoprestamos.component';

describe('PagoprestamosComponent', () => {
  let component: PagoprestamosComponent;
  let fixture: ComponentFixture<PagoprestamosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PagoprestamosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagoprestamosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
