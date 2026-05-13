import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrestatariosComponent } from './prestatarios.component';

describe('PrestatariosComponent', () => {
  let component: PrestatariosComponent;
  let fixture: ComponentFixture<PrestatariosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrestatariosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrestatariosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
