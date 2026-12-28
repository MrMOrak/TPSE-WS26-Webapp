'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import { usePathname } from 'next/navigation';
import AppNavbar from './Navigationbar/AppNavbar';
import SideMenu from './Navigationbar/SideMenu';

/** Puts the navigation around every page except the login page. */
export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/login') return children;

  return (
    <Box sx={{ display: 'flex' }}>
      <SideMenu />
      <AppNavbar />
      <Box component="main" sx={{ flexGrow: 1, p: 2 }}>
        {children}
      </Box>
    </Box>
  );
}