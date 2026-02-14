import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For My Arya 💕",
  description: "A Valentine's Day love letter for the most beautiful person in the world",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
