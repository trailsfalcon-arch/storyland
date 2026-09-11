import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Storyland Admin",
  description: "Storyland content admin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
