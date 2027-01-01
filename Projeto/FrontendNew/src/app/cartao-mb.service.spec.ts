import { TestBed } from '@angular/core/testing';

import { CartaoMBService } from './cartao-mb.service';
import { TEST_IMPORTS } from './testing';

describe('CartaoMBService', () => {
  let service: CartaoMBService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: TEST_IMPORTS });
    service = TestBed.inject(CartaoMBService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
