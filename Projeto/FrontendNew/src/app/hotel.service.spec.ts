import { TestBed } from '@angular/core/testing';

import { HotelService } from './hotel.service';
import { TEST_IMPORTS } from './testing';

describe('HotelService', () => {
  let service: HotelService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: TEST_IMPORTS });
    service = TestBed.inject(HotelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
