import { NO_ERRORS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QuartoPaginaDetalhesComponent } from './quarto-pagina-detalhes.component';
import { TEST_IMPORTS } from '../testing';

describe('QuartoPaginaDetalhesComponent', () => {
  let component: QuartoPaginaDetalhesComponent;
  let fixture: ComponentFixture<QuartoPaginaDetalhesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      schemas: [ NO_ERRORS_SCHEMA ],
      declarations: [ QuartoPaginaDetalhesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QuartoPaginaDetalhesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
