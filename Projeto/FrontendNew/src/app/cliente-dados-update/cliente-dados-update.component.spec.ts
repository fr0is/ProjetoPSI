import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteDadosUpdateComponent } from './cliente-dados-update.component';
import { TEST_IMPORTS } from '../testing';

describe('ClienteDadosUpdateComponent', () => {
  let component: ClienteDadosUpdateComponent;
  let fixture: ComponentFixture<ClienteDadosUpdateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      schemas: [ NO_ERRORS_SCHEMA ],
      declarations: [ ClienteDadosUpdateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClienteDadosUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
