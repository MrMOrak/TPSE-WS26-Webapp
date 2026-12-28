/** Ends the session; after that, proxy.ts redirects to the login page. */
export async function logout() {
  await fetch('/api/auth/logout', { method: 'POST' });
  window.location.reload();
}