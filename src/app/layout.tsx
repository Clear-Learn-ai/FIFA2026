import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ["400", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "FIFA 2026 Toronto - Interactive City Guide",
  description: "Your playful, colorful guide to navigating Toronto during FIFA World Cup 2026. Discover cultural neighborhoods, match venues, transit routes, and the best spots to experience the beautiful game.",
  keywords: "FIFA 2026, Toronto, World Cup, BMO Field, TTC, Transit, Cultural Guide, Interactive Map",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-gradient-to-br from-toronto-blue via-toronto-purple to-fifa-primary`}
      >
        {children}
      </body>
    </html>
  );
}
