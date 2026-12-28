'use client';

import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import TuLogo from '../../components/Navigationbar/TuLogo';

export default function LoginPage() {
  const [error, setError] = React.useState(''); // empty = no error message visible

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // we send the data ourselves instead of letting the browser reload the page
    const form = new FormData(event.currentTarget); // reads the inputs by their name attribute
    setError('');

    // next.config.ts forwards /api/... to the backend (POST /auth/login)
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: form.get('username'), password: form.get('password') }),
    });

    if (response.ok) {
      window.location.reload(); // we have a session cookie now, so proxy.ts redirects to the start page
    } else if (response.status === 401) {
      setError('Wrong username or password');
    } else {
      setError('Login is currently not possible. Please try again later.'); // e.g. the backend is not running
    }
  }

  return (
    <Box component="main" sx={{ minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Card variant="outlined" sx={{ width: '100%', maxWidth: 400, p: 4 }}>
        {/* method="post" keeps the password out of the URL, even if JavaScript has not loaded yet */}
        <Box component="form" method="post" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TuLogo />
          <Typography component="h1" variant="h4">Login</Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Username" name="username" autoComplete="username" required />
          <TextField label="Password" name="password" type="password" autoComplete="current-password" required />
          <Button type="submit" variant="contained">Login</Button>
        </Box>
      </Card>
    </Box>
  );
}