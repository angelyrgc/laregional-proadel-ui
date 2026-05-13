import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CribasComponent } from './cribas.component';

describe('CribasComponent', () => {
  let component: CribasComponent;
  let fixture: ComponentFixture<CribasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CribasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CribasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
