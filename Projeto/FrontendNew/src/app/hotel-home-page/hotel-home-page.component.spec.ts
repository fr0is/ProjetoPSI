import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HotelHomePageComponent } from './hotel-home-page.component';
import { TEST_IMPORTS } from '../testing';

describe('HotelHomePageComponent', () => {
  let component: HotelHomePageComponent;
  let fixture: ComponentFixture<HotelHomePageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      schemas: [ NO_ERRORS_SCHEMA ],
      declarations: [ HotelHomePageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HotelHomePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
