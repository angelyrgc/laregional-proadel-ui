import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintformcreditoComponent } from './printformcredito.component';

describe('PrintformcreditoComponent', () => {
  let component: PrintformcreditoComponent;
  let fixture: ComponentFixture<PrintformcreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrintformcreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrintformcreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
