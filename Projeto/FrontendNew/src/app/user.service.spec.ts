import { TestBed } from '@angular/core/testing';

import { UserService } from './user.service';
import { TEST_IMPORTS } from './testing';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: TEST_IMPORTS });
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
