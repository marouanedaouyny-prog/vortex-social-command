import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "VORTEX - Social Command Center",
  description: "Unified Social Media Command Dashboard - AI-powered analytics, scheduling, and viral content optimization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
        style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
