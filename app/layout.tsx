import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/app/context/ThemeContext";
import { DateFilterProvider } from "@/app/context/DateFilterContext";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
  preload: false,
});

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
    <html lang="en" className={archivo.variable}>
      <body className={`${archivo.className} antialiased`}>
        <ThemeProvider>
          <DateFilterProvider>
            {children}
          </DateFilterProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
