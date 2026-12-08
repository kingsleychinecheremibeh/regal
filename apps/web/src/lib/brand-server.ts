import { headers } from "next/headers";
import { brandForHost, type Brand } from "./brand";

/** The brand for the domain this request came in on. */
export async function getBrand(): Promise<Brand> {
  const h = await headers();
  return brandForHost(h.get("x-forwarded-host") ?? h.get("host"));
}
