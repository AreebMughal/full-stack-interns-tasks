import { AuthGuard } from './auth.guard.js';

describe('ProductsGuard', () => {
  it('should be defined', () => {
    expect(new AuthGuard()).toBeDefined();
  });
});
