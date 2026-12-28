// @vitest-environment node
// ^ Run this file without a fake browser: proxy.ts runs on the server, not in the browser.

import { NextRequest } from 'next/server'; // the request object Next.js hands to proxy()
import { afterEach, expect, it, vi } from 'vitest'; // test tools: it = one test, expect = check, vi = fakes
import { proxy } from './proxy'; // the function we test

// After each test, put the real fetch back (some tests replace it with a fake)
afterEach(() => vi.unstubAllGlobals());

// Helper that plays "browser": it opens a page, optionally with a cookie,
// and returns where proxy() sends us. null means: no redirect, the page is shown.
async function open(path: string, cookie?: string) {
  // Build a request as if the browser asked for this page
  const request = new NextRequest(`http://localhost:3000${path}`, { headers: cookie ? { cookie } : {} });
  const response = await proxy(request); // let the doorman decide
  return response.headers.get('location'); // a redirect carries its target in the "location" header
}

// Case 1: no cookie at all -> the doorman does not even ask the backend
it('redirects to the login page without a cookie', async () => {
  expect(await open('/teaching')).toBe('http://localhost:3000/login'); // protected page -> login
  expect(await open('/login')).toBeNull(); // the login page itself stays open (otherwise: endless redirect)
});

// Case 2: there is a cookie, but the backend says it is not valid (401)
it('redirects to the login page if the backend rejects the cookie', async () => {
  // Fake fetch: every request to the backend answers "not ok", like after a backend restart
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
  expect(await open('/', 'session=old')).toBe('http://localhost:3000/login');
});

// Case 3: the backend is not running at all, so fetch itself fails
it('redirects to the login page if the backend is not reachable', async () => {
  // Fake fetch: throws an error instead of answering
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  expect(await open('/', 'session=abc')).toBe('http://localhost:3000/login'); // fail safe: no access
});

// Case 4: the backend accepts the cookie (200)
it('lets logged-in users through and skips the login page', async () => {
  // Fake fetch: the backend answers "ok"
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }));
  expect(await open('/teaching', 'session=abc')).toBeNull(); // page is shown
  expect(await open('/login', 'session=abc')).toBe('http://localhost:3000/'); // already logged in -> start page
});