
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Box, CssBaseline } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import AppNavbar from '../components/Navigationbar/AppNavbar'
import SideMenu from '../components/Navigationbar/SideMenu'
import Header from '../components/Navigationbar/Header';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FG Geodesy"
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppRouterCacheProvider>
          <CssBaseline />

          <Box sx={{ display: "flex", minHeight: '100vh' }}>
            <SideMenu />

            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <AppNavbar />

              <Box component="main" sx={{ p: 2, minWidth: 0  }}>
                <Header />

                {children}
              </Box>
            </Box>
          </Box>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
