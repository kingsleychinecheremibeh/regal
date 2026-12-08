import { describe, expect, it } from "vitest";
import { siteFor } from "../src/site";

const config = {
  PUBLIC_WEB_URL: "https://regvalvest.com",
  CORS_ORIGINS: [
    "https://regvalvest.com",
    "https://www.regvalvest.com",
    "https://turboxglobal.com",
  ],
};

describe("siteFor", () => {
  it("uses the TurboXGlobal name and address for turboxglobal.com", () => {
    expect(siteFor({ origin: "https://turboxglobal.com" }, config)).toEqual({
      name: "TurboXGlobal",
      slug: "turboxglobal",
      url: "https://turboxglobal.com",
    });
  });

  it("uses Regvalvest for regvalvest.com and www", () => {
    expect(siteFor({ origin: "https://www.regvalvest.com" }, config)).toEqual({
      name: "Regvalvest",
      slug: "regvalvest",
      url: "https://www.regvalvest.com",
    });
  });

  it("reads the proxy's forwarded host when there is no Origin", () => {
    expect(
      siteFor(
        { "x-forwarded-host": "turboxglobal.com", "x-forwarded-proto": "https" },
        config,
      ).name,
    ).toBe("TurboXGlobal");
    expect(
      siteFor({ referer: "https://turboxglobal.com/dashboard/statements" }, config)
        .url,
    ).toBe("https://turboxglobal.com");
  });

  it("never trusts an unlisted origin for email links", () => {
    const site = siteFor(
      { origin: "https://evil.example", "x-forwarded-host": "evil.example" },
      config,
    );
    expect(site.url).toBe("https://regvalvest.com");
    expect(siteFor({}, config).name).toBe("Regvalvest");
  });
});
