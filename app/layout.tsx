import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Uday Properties — Sale, Purchase & Rent | Residential · Commercial · Industrial",
  description:
    "Uday Properties deals in all types of properties — Residential (Free Hold, General, 5% & 6% Quota), Commercial plots, co-working spaces and shops, and Industrial land. Garhi Gol Chakkar, Pushta Road, Sector 121.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
