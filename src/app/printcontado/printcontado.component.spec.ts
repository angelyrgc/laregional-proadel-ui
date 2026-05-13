import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintcontadoComponent } from './printcontado.component';

describe('PrintcontadoComponent', () => {
  let component: PrintcontadoComponent;
  let fixture: ComponentFixture<PrintcontadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrintcontadoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrintcontadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
