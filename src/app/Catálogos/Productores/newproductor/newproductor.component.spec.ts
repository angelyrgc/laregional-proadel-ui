import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewproductorComponent } from './newproductor.component';

describe('NewproductorComponent', () => {
  let component: NewproductorComponent;
  let fixture: ComponentFixture<NewproductorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewproductorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewproductorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
