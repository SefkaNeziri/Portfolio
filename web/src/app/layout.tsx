
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Podešavamo fontove.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Naslov i opis koji se koriste u pretraživačima.
export const metadata: Metadata = {
  title: "Sefka Neziri | Junior Full-Stack Developer",
  description:
    "Portfolio of Sefka Neziri, Software Technology Engineering student at VIA University College, exploring full-stack development through academic and personal projects.",
  robots: {
    index: true,
    follow: true,
  },
};

// RootLayout obuhvata sve stranice aplikacije.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
