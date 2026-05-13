import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagoproveedoresComponent } from './pagoproveedores.component';

describe('PagoproveedoresComponent', () => {
  let component: PagoproveedoresComponent;
  let fixture: ComponentFixture<PagoproveedoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PagoproveedoresComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagoproveedoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
