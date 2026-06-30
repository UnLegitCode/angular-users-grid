import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { activateUnauthenticatedGuard } from './activate-unauthenticated-guard';

describe('activateUnauthenticatedGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => activateUnauthenticatedGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
