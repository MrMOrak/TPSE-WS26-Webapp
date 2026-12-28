// Root layout: Next.js wraps EVERY page of the app in this component.
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CssBaseline } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import AppShell from '../components/AppShell'

// Fonts from Google, used via the CSS variables in <html> below
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Next.js puts this into the <head> of every page: the title shown in the browser tab
export const metadata: Metadata = {
  title: "FG Geodesy"
};

// children = the content of the page that is currently open (e.g. app/teaching/page.tsx)
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
           <AppRouterCacheProvider>
          <CssBaseline />
          {/* Adds the navigation around the page, except on /login */}
          <AppShell>{children}</AppShell>
        </AppRouterCacheProvider>
        </body>
    </html>
  );
}
