import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { BrandProvider } from "@/components/brand-context";
import { brandText } from "@/lib/brand";
import { getBrand } from "@/lib/brand-server";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});
const body = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrand();
  return {
    title: brandText(
      "Regvalvest: Everything You Need to Build Wealth",
      brand,
    ),
    description: brandText(
      "Regvalvest is one account to trade digital assets, send money across borders, hold USD, EUR and GBP, spend with virtual cards and grow your wealth.",
      brand,
    ),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const brand = await getBrand();
  return (
    <html
      lang="en"
      data-brand={brand.key}
      className={`${display.variable} ${body.variable}`}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <BrandProvider brand={brand}>{children}</BrandProvider>
      </body>
    </html>
  );
}
