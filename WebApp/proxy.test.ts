// @vitest-environment node
// (the line above runs this file without a fake browser, because proxy.ts runs on the server)
import { NextRequest } from 'next/server';
import { afterEach, expect, it, vi } from 'vitest';
import { proxy } from './proxy';

afterEach(() => vi.unstubAllGlobals()); // restore the real fetch

// Helper: opens a page and returns where the proxy redirects to (null = no redirect, page is shown)
async function open(path: string, cookie?: string) {
  const request = new NextRequest(`http://localhost:3000${path}`, { headers: cookie ? { cookie } : {} });
  return (await proxy(request)).headers.get('location');
}

it('redirects to the login page without a cookie', async () => {
  expect(await open('/teaching')).toBe('http://localhost:3000/login');
  expect(await open('/login')).toBeNull(); // the login page itself must stay reachable (no endless redirect)
});

it('redirects to the login page if the backend rejects the cookie', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false })); // e.g. after a backend restart
  expect(await open('/', 'session=old')).toBe('http://localhost:3000/login');
});

it('redirects to the login page if the backend is not reachable', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline'))); // fetch itself fails
  expect(await open('/', 'session=abc')).toBe('http://localhost:3000/login');
});

it('lets logged-in users through and skips the login page', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true })); // the backend accepts the cookie
  expect(await open('/teaching', 'session=abc')).toBeNull();
  expect(await open('/login', 'session=abc')).toBe('http://localhost:3000/');
});