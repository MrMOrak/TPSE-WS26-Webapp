// Tests for the login page: we simulate a user typing and clicking, and check how the page reacts.
// The real backend is not used: fetch is replaced by a fake (mock) that answers whatever each test needs.
import { fireEvent, render, screen, waitFor } from '@testing-library/react'; // draw the page in a fake browser and interact with it
import { afterEach, beforeEach, expect, it, vi } from 'vitest'; // test runner: define tests, check results, create fakes
import LoginPage from './page'; // the component under test

// Fake functions (mocks): they do nothing by themselves, but record every call,
// so we can check later whether and with which arguments they were called.
const fetchMock = vi.fn(); // replaces the real backend
const reloadMock = vi.fn(); // after a reload, proxy.ts redirects to the start page

// Runs before every test: swap the real browser functions for our fakes
beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock); // every fetch(...) in the page now calls fetchMock instead of the network
  // Keep everything of window.location and only replace reload (the fake browser cannot really reload)
  vi.stubGlobal('location', { ...window.location, reload: reloadMock });
});

// Runs after every test: undo the swap and forget recorded calls, so the tests do not influence each other
afterEach(() => {
  vi.unstubAllGlobals(); // the real fetch and location are back
  vi.clearAllMocks(); // reset the call history of fetchMock and reloadMock
});

// Helper for all tests: shows the page, fills in the form and clicks the button, like a real user
function submitLogin() {
  render(<LoginPage />); // draw the login page in the fake browser
  // Find each input by its visible label and type into it.
  // /username/i ignores upper/lower case and the " *" that MUI adds to required fields.
  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'dev' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'secret' } });
  fireEvent.click(screen.getByRole('button', { name: 'Login' })); // click the button labelled "Login"
}

// Case 1: correct login data -> the page reloads, then proxy.ts sends the user to the start page
it('sends the login data and reloads the page', async () => {
  fetchMock.mockResolvedValue({ ok: true, status: 200 }); // the fake backend answers "200 OK"
  submitLogin();
  // The page waits for the backend (await fetch), so we wait until reload has been called
  await waitFor(() => expect(reloadMock).toHaveBeenCalled());
  // What did the page send? calls[0] is the first fetch call with its two arguments: URL and options
  const [url, options] = fetchMock.mock.calls[0];
  expect(url).toBe('/api/auth/login'); // the right address (next.config.ts forwards /api to the backend)
  expect(JSON.parse(options.body)).toEqual({ username: 'dev', password: 'secret' }); // exactly what was typed in
});

// Case 2: wrong username or password -> error message, the user stays on the login page
it('shows an error and stays on the page if the login is wrong', async () => {
  fetchMock.mockResolvedValue({ ok: false, status: 401 }); // 401 = the backend rejects the login data
  submitLogin();
  // findByRole waits until the error box appears (an MUI Alert has the role "alert")
  expect(await screen.findByRole('alert')).toHaveTextContent('Wrong username or password');
  expect(reloadMock).not.toHaveBeenCalled(); // no reload, so the user can try again
});

// Case 3: the backend has a problem -> a different message, so it does not look like a wrong password
it('shows a different error if the backend is not available', async () => {
  // 500 = server error; the /api forwarding also answers with 500 if the backend is not running
  fetchMock.mockResolvedValue({ ok: false, status: 500 });
  submitLogin();
  expect(await screen.findByRole('alert')).toHaveTextContent('currently not possible'); // part of the message is enough
});