import { TestBed } from '@angular/core/testing';

import { QuartoService } from './quarto.service';
import { TEST_IMPORTS } from './testing';

describe('QuartoService', () => {
  let service: QuartoService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: TEST_IMPORTS });
    service = TestBed.inject(QuartoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
