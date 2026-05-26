import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LovizWidget from "./components/LovizWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Vizlo — AI-powered invoice processing",
  description:
    "Vizlo captures every purchase invoice — from email, PEPPOL, or drag-and-drop — extracts data with AI, and pushes it straight to your accounting software. No re-keying. No missed invoices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <LovizWidget />
      </body>
    </html>
  );
}
