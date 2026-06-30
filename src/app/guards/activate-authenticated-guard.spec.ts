import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { activateAuthenticatedGuard } from './activate-authenticated-guard';

describe('authenticatedGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => activateAuthenticatedGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
