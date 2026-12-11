import type { Metadata } from "next";
import { Playfair_Display, League_Spartan } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal"],
  variable: "--font-logo",
  display: "swap",
});

const spartan = League_Spartan({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Academy of Bharata Natyam — Pandanallur tradition since 1948",
  description:
    "Bharata Natyam in the authentic Pandanallur style, taught by four generations of one family of gurus. Classes in Bangalore and London.",
  icons: { icon: "/img/nataraja.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${spartan.variable}`}>
      <body>{children}</body>
    </html>
  );
}
