import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuartosServicosComponent } from './quartos-servicos.component';
import { TEST_IMPORTS } from '../testing';

describe('QuartosServicosComponent', () => {
  let component: QuartosServicosComponent;
  let fixture: ComponentFixture<QuartosServicosComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      schemas: [ NO_ERRORS_SCHEMA ],
      declarations: [ QuartosServicosComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuartosServicosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
