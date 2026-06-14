import type { Metadata } from "next";
import { Bebas_Neue, Oswald, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NOSH | Smash Burgers & More | G-9 Islamabad",
  description: "Premium smash burgers, crispy fried chicken & loaded fries. Open till 3AM at Taqwa Market, G-9/4, Islamabad. Order on Foodpanda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-nosh-black antialiased">
      <body className={`${bebasNeue.variable} ${oswald.variable} ${inter.variable} font-body min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
