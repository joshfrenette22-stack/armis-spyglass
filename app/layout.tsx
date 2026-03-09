import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Armis Spyglass — GTM Intelligence",
  description: "Internal GTM intelligence platform for Armis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" style={{ fontFamily: "'Inter', 'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>{children}</body>
    </html>
  );
}
