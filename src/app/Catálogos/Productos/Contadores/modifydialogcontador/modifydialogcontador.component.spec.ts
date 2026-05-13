import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifydialogcontadorComponent } from './modifydialogcontador.component';

describe('ModifydialogcontadorComponent', () => {
  let component: ModifydialogcontadorComponent;
  let fixture: ComponentFixture<ModifydialogcontadorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifydialogcontadorComponent]
    });
    fixture = TestBed.createComponent(ModifydialogcontadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
