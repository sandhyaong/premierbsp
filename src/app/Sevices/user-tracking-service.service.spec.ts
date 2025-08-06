import { TestBed } from '@angular/core/testing';

import { UserTrackingServiceService } from './user-tracking-service.service';

describe('UserTrackingServiceService', () => {
  let service: UserTrackingServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserTrackingServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
