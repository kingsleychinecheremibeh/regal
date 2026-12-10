/**
 * The site runs under two names on two domains with shared accounts:
 * turboxglobal.com shows TurboXGlobal, every other host shows Regvalvest.
 * Copy is written once with the Regvalvest names; `text` swaps them per site.
 */
export type Brand = {
  key: "regvalvest" | "turboxglobal";
  name: string;
  pay: string;
};

export const BRANDS: Record<Brand["key"], Brand> = {
  regvalvest: { key: "regvalvest", name: "Regvalvest", pay: "RegvalPay" },
  turboxglobal: { key: "turboxglobal", name: "TurboXGlobal", pay: "TurboXPay" },
};

export function brandForHost(host: string | null | undefined): Brand {
  const name = (host ?? "").toLowerCase().split(":")[0];
  // turboxglobal.localhost lets both sites be previewed on one computer.
  return name === "turboxglobal.com" ||
    name.endsWith(".turboxglobal.com") ||
    name === "turboxglobal.localhost"
    ? BRANDS.turboxglobal
    : BRANDS.regvalvest;
}

/** Replace the Regvalvest names in a piece of copy with this site's names. */
export function brandText(text: string, brand: Brand): string {
  if (brand.key === "regvalvest") return text;
  return text
    .replaceAll("RegvalPay", brand.pay)
    .replaceAll("Regvalvest", brand.name);
}

/** brandText applied to every string inside plain data (page copy, FAQ). */
export function brandData<T>(value: T, brand: Brand): T {
  if (brand.key === "regvalvest") return value;
  if (typeof value === "string") return brandText(value, brand) as T;
  if (Array.isArray(value))
    return value.map((item) => brandData(item, brand)) as T;
  if (value && typeof value === "object" && !("$$typeof" in value))
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, brandData(v, brand)]),
    ) as T;
  return value;
}
