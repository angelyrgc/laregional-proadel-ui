import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsumocreditoComponent } from './insumocredito.component';

describe('InsumocreditoComponent', () => {
  let component: InsumocreditoComponent;
  let fixture: ComponentFixture<InsumocreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InsumocreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InsumocreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
