import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import LoginPage from './page';

const fetchMock = vi.fn(); // replaces the real backend
const reloadMock = vi.fn(); // after a reload, proxy.ts redirects to the start page

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  vi.stubGlobal('location', { ...window.location, reload: reloadMock });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

function submitLogin() {
  render(<LoginPage />);
  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'dev' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'secret' } });
  fireEvent.click(screen.getByRole('button', { name: 'Login' }));
}

it('sends the login data and reloads the page', async () => {
  fetchMock.mockResolvedValue({ ok: true, status: 200 });
  submitLogin();
  await waitFor(() => expect(reloadMock).toHaveBeenCalled());
  const [url, options] = fetchMock.mock.calls[0];
  expect(url).toBe('/api/auth/login');
  expect(JSON.parse(options.body)).toEqual({ username: 'dev', password: 'secret' });
});

it('shows an error and stays on the page if the login is wrong', async () => {
  fetchMock.mockResolvedValue({ ok: false, status: 401 });
  submitLogin();
  expect(await screen.findByRole('alert')).toHaveTextContent('Wrong username or password');
  expect(reloadMock).not.toHaveBeenCalled();
});

it('shows a different error if the backend is not available', async () => {
  fetchMock.mockResolvedValue({ ok: false, status: 500 });
  submitLogin();
  expect(await screen.findByRole('alert')).toHaveTextContent('currently not possible');
});