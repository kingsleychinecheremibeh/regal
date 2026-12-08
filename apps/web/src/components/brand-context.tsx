"use client";

import { createContext, useContext } from "react";
import { BRANDS, brandText, type Brand } from "@/lib/brand";

const BrandContext = createContext<Brand>(BRANDS.regvalvest);

export function BrandProvider({
  brand,
  children,
}: {
  brand: Brand;
  children: React.ReactNode;
}) {
  return <BrandContext value={brand}>{children}</BrandContext>;
}

/** This site's brand, plus `t` to swap the Regvalvest names in a string. */
export function useBrand() {
  const brand = useContext(BrandContext);
  return { ...brand, t: (text: string) => brandText(text, brand) };
}
