import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Berojgar Engineer Cafe | Share Your Experience",
  description:
    "Create an editable review suggestion for your visit to Berojgar Engineer Cafe in Pune.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
