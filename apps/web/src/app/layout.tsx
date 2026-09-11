import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Storyland",
  description: "Beautiful stories. Wonderful lessons.",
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
