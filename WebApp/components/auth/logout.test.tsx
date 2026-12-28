// Tests that the Logout entry in the menu really logs the user out.
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import OptionsMenu from '../Navigationbar/OptionsMenu';

afterEach(() => vi.unstubAllGlobals()); // restore the real browser functions

it('ends the session and reloads the page when Logout is clicked', async () => {
  // Replace fetch and reload with fakes that only remember their calls
  const fetchMock = vi.fn().mockResolvedValue({ ok: true });
  const reloadMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
  vi.stubGlobal('location', { ...window.location, reload: reloadMock });

  // Do what a user does: open the three-dot menu and click Logout
  render(<OptionsMenu />);
  fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
  fireEvent.click(screen.getByText('Logout'));

  // The backend was told to end the session, and the page was reloaded
  await waitFor(() => expect(reloadMock).toHaveBeenCalled());
  expect(fetchMock).toHaveBeenCalledWith('/api/auth/logout', { method: 'POST' });
});