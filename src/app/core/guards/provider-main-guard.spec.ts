import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { providerMainGuard } from './provider-main-guard';

describe('providerMainGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => providerMainGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
