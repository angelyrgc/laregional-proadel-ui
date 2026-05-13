import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletecreditoComponent } from './deletecredito.component';

describe('DeletecreditoComponent', () => {
  let component: DeletecreditoComponent;
  let fixture: ComponentFixture<DeletecreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeletecreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeletecreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
