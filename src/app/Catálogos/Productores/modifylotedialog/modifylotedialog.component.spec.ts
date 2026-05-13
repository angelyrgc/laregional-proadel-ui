import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifylotedialogComponent } from './modifylotedialog.component';

describe('ModifylotedialogComponent', () => {
  let component: ModifylotedialogComponent;
  let fixture: ComponentFixture<ModifylotedialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModifylotedialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifylotedialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
