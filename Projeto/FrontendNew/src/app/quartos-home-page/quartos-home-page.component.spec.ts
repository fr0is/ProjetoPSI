import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuartosHomePageComponent } from './quartos-home-page.component';
import { TEST_IMPORTS } from '../testing';

describe('QuartosHomePageComponent', () => {
  let component: QuartosHomePageComponent;
  let fixture: ComponentFixture<QuartosHomePageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      schemas: [ NO_ERRORS_SCHEMA ],
      declarations: [ QuartosHomePageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuartosHomePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
