import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteListaRouteComponent } from './cliente-lista-route.component';
import { TEST_IMPORTS } from '../testing';

describe('ClienteListaRouteComponent', () => {
  let component: ClienteListaRouteComponent;
  let fixture: ComponentFixture<ClienteListaRouteComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      schemas: [ NO_ERRORS_SCHEMA ],
      declarations: [ ClienteListaRouteComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClienteListaRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
