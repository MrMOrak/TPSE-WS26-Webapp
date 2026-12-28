import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import LoginPage from './page';

// Mocks are fake functions that record every call, so the tests can check what the page did
const fetchMock = vi.fn(); // replaces the real backend
const reloadMock = vi.fn(); // after a reload, proxy.ts redirects to the start page

// Before each test: use the fakes instead of the real fetch and reload
beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  vi.stubGlobal('location', { ...window.location, reload: reloadMock }); // only reload is replaced
});

// After each test: restore the real functions and clear recorded calls, so the tests do not influence each other
afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

/** Shows the login page, fills in the form and clicks "Login", like a user. */
function submitLogin() {
  render(<LoginPage />);
  // Regex, because MUI adds " *" to the labels of required fields
  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'dev' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'secret' } });
  fireEvent.click(screen.getByRole('button', { name: 'Login' }));
}

// Correct login: the page sends the typed data to the backend and reloads,
// so proxy.ts can redirect to the start page
it('sends the login data and reloads the page', async () => {
  fetchMock.mockResolvedValue({ ok: true, status: 200 }); // the backend accepts the login
  submitLogin();
  await waitFor(() => expect(reloadMock).toHaveBeenCalled()); // the page waits for fetch first
  const [url, options] = fetchMock.mock.calls[0]; // arguments of the first fetch call
  expect(url).toBe('/api/auth/login');
  expect(JSON.parse(options.body)).toEqual({ username: 'dev', password: 'secret' });
});

// Wrong username or password: an error message appears and the user stays on the login page
it('shows an error and stays on the page if the login is wrong', async () => {
  fetchMock.mockResolvedValue({ ok: false, status: 401 }); // the backend rejects the login data
  submitLogin();
  expect(await screen.findByRole('alert')).toHaveTextContent('Wrong username or password'); // findByRole waits for the alert
  expect(reloadMock).not.toHaveBeenCalled();
});

// Backend problem: a different message, so it does not look like a wrong password
it('shows a different error if the backend is not available', async () => {
  fetchMock.mockResolvedValue({ ok: false, status: 500 }); // the /api forwarding answers 500 if the backend is down
  submitLogin();
  expect(await screen.findByRole('alert')).toHaveTextContent('currently not possible');
});