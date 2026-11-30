import { NextResponse } from 'next/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cookieSecure, setToken } from './session';

afterEach(() => vi.unstubAllEnvs());

describe('cookieSecure', () => {
  it('is true in production when COOKIE_SECURE is not set', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('COOKIE_SECURE', '');
    expect(cookieSecure()).toBe(true);
  });

  it('lets COOKIE_SECURE=false override production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('COOKIE_SECURE', 'false');
    expect(cookieSecure()).toBe(false);
  });

  it('lets COOKIE_SECURE=true turn it on outside production', () => {
    vi.stubEnv('NODE_ENV', 'development');
    vi.stubEnv('COOKIE_SECURE', 'true');
    expect(cookieSecure()).toBe(true);
  });

  it('is false in test/dev when COOKIE_SECURE is not set', () => {
    vi.stubEnv('COOKIE_SECURE', '');
    vi.stubEnv('NODE_ENV', 'test');
    expect(cookieSecure()).toBe(false);
    vi.stubEnv('NODE_ENV', 'development');
    expect(cookieSecure()).toBe(false);
  });
});

describe('setToken', () => {
  const setCookie = () => {
    const res = NextResponse.json({});
    setToken(res, 'abc');
    return res.headers.get('set-cookie') ?? '';
  };

  it('adds Secure to the cookie when cookieSecure is true', () => {
    vi.stubEnv('COOKIE_SECURE', 'true');
    expect(setCookie()).toMatch(/;\s*Secure/i);
  });

  it('omits Secure when cookieSecure is false', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('COOKIE_SECURE', 'false');
    expect(setCookie()).not.toMatch(/Secure/i);
  });
});
