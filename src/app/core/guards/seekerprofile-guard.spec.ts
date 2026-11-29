import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { seekerprofileGuard } from './seekerprofile-guard';

describe('seekerprofileGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => seekerprofileGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
