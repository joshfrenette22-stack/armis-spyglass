import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/app/context/ThemeContext";
import { DateFilterProvider } from "@/app/context/DateFilterContext";

export const metadata: Metadata = {
  title: "Armis Spyglass — GTM Intelligence",
  description: "Internal GTM intelligence platform for Armis",
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Load Archivo from Google Fonts at runtime — avoids build-time network fetch */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <style>{`:root { --font-archivo: 'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }`}</style>
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <DateFilterProvider>
            {children}
          </DateFilterProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
