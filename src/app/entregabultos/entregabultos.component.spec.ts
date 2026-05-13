import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntregabultosComponent } from './entregabultos.component';

describe('EntregabultosComponent', () => {
  let component: EntregabultosComponent;
  let fixture: ComponentFixture<EntregabultosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EntregabultosComponent]
    });
    fixture = TestBed.createComponent(EntregabultosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
