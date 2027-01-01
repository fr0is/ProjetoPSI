import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservaQuartoComponent } from './reserva-quarto.component';
import { TEST_IMPORTS } from '../testing';

describe('ReservaQuartoComponent', () => {
  let component: ReservaQuartoComponent;
  let fixture: ComponentFixture<ReservaQuartoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      schemas: [ NO_ERRORS_SCHEMA ],
      declarations: [ ReservaQuartoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservaQuartoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
