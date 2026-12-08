import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { business } from "@config/business";

const root = process.cwd();

describe("the QR code on the contact page", () => {
  it("opens the /links page, like the truck magnets' code", () => {
    const svg = readFileSync(join(root, "public/qr/links.svg"), "utf8");
    // scripts/make-qr.py writes the address it encodes as the SVG's title.
    const url = svg.match(/<title>([^<]+)<\/title>/)?.[1];
    expect(url).toBe("https://thegutter-guys.com/links");
    expect(svg).toContain("viewBox=");
    expect(existsSync(join(root, "public/qr/links.png"))).toBe(true);
    expect(existsSync(join(root, "public/links/index.html"))).toBe(true);
  });

  it("lists the same profiles as the /links page", () => {
    const page = readFileSync(join(root, "public/links/index.html"), "utf8");
    for (const [k, href] of Object.entries(business.profiles))
      if (href.trim()) expect(page, k).toContain(href.replace(/&/g, "&amp;"));
  });
});
