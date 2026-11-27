
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aashiana | Find Your Dream Property",
  description:
    "Discover, buy, sell, and invest in properties with Aashiana, your AI-powered real estate platform.",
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
