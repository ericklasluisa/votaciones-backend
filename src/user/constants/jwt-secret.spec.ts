import { getJwtSecret } from './jwt-secret';

describe('getJwtSecret', () => {
  const secretFrom = (value?: string) =>
    getJwtSecret({
      get: (key: string) => (key === 'JWT_SECRET' ? value : undefined),
    });

  it('returns the value of JWT_SECRET', () => {
    expect(secretFrom('test-only-value')).toBe('test-only-value');
  });

  it.each([undefined, '', '   '])(
    'fails when JWT_SECRET is missing or blank: %j',
    (value) => {
      expect(() => secretFrom(value)).toThrow('JWT_SECRET is not set');
    },
  );
});
