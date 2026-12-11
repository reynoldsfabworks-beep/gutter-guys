import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * The cost guides only send people to online prices when the booking page
 * can show them. The guides read the booking settings when they load, so
 * each case loads them fresh with its own settings.
 */

const bookingKeys = [
  "KV_REST_API_URL",
  "KV_REST_API_TOKEN",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "ADMIN_PASSWORD",
  "RESEND_API_KEY",
];

async function loadGuides(env: Record<string, string>) {
  for (const key of bookingKeys) vi.stubEnv(key, "");
  for (const [key, value] of Object.entries(env)) vi.stubEnv(key, value);
  vi.resetModules();
  const { getGuide } = await import("@/content/guides");
  const text = (slug: string) => JSON.stringify(getGuide(slug));
  return {
    gutter: text("gutter-cleaning-cost-bay-area"),
    driveway: text("driveway-cleaning-cost-bay-area"),
    windows: text("window-cleaning-cost-bay-area"),
  };
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("cost guides and online prices", () => {
  it("point to a photo quote while booking is off on the live site", async () => {
    const g = await loadGuides({ VERCEL_ENV: "production" });
    for (const text of Object.values(g)) expect(text).not.toMatch(/online/i);
    expect(g.gutter).toContain(
      "send a few photos of your home for a free quote",
    );
    expect(g.driveway).toContain("we reply with an exact price");
    expect(g.windows).toContain("we reply with the price");
  });

  it("point to online prices once booking is live", async () => {
    const g = await loadGuides({
      VERCEL_ENV: "production",
      KV_REST_API_URL: "https://test-only.upstash.io",
      KV_REST_API_TOKEN: "test-only-token",
      ADMIN_PASSWORD: "test-only-password",
      RESEND_API_KEY: "re_test_only",
    });
    expect(g.gutter).toContain("enter your home's size online");
    expect(g.driveway).toContain("see an exact price online");
    expect(g.windows).toContain("Pick those options online");
  });
});
