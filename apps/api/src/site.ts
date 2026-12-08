/**
 * The website runs under two names with shared accounts: turboxglobal.com is
 * TurboXGlobal, regvalvest.com is Regvalvest. Emails and downloads follow the
 * site the request came from. Only configured web origins are trusted, so a
 * forged header can never put another domain into an email link.
 */
type Headers = Record<string, string | string[] | undefined>;

export type Site = { name: string; slug: string; url: string };

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value)?.split(",")[0]?.trim() || undefined;

export function siteFor(
  headers: Headers,
  config: { CORS_ORIGINS: string[]; PUBLIC_WEB_URL: string },
): Site {
  const allowed = [config.PUBLIC_WEB_URL, ...config.CORS_ORIGINS];
  const candidates: string[] = [];
  const origin = first(headers.origin);
  if (origin) candidates.push(origin);
  const host = first(headers["x-forwarded-host"]);
  if (host)
    candidates.push(`${first(headers["x-forwarded-proto"]) ?? "https"}://${host}`);
  const referer = first(headers.referer);
  if (referer)
    try {
      candidates.push(new URL(referer).origin);
    } catch {
      // ignore a malformed referer
    }
  const url =
    candidates.find((candidate) => allowed.includes(candidate)) ??
    config.PUBLIC_WEB_URL;
  return /(^|\.)turboxglobal\.com$/i.test(new URL(url).hostname)
    ? { name: "TurboXGlobal", slug: "turboxglobal", url }
    : { name: "Regvalvest", slug: "regvalvest", url };
}
