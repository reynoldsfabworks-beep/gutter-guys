import { cacheLife, cacheTag } from "next/cache";
import { sitePromos } from "@config/promos";
import {
  PROMOS_TAG,
  livePromos,
  promoToday,
  toPublicPromo,
  type PublicPromo,
} from "./promos";
import { redisStore, storeConfig } from "./store";

/**
 * The promotions showing today, newest first, for the public site. Cached,
 * and refreshed as soon as the owner adds or removes one (the owner API
 * revalidates the "promos" tag). It is also checked again every hour, so a
 * promotion starts and ends within an hour of midnight. The ones set in
 * the code (config/promos.ts) show first; if the database cannot be
 * reached, only those show.
 */
export async function publicPromos(): Promise<PublicPromo[]> {
  "use cache";
  cacheTag(PROMOS_TAG);
  cacheLife("hours");
  const today = promoToday();
  const fromCode = livePromos(sitePromos, today);
  const cfg = storeConfig();
  if (!cfg) return fromCode;
  try {
    const list = await redisStore(cfg).listPromos();
    return [...fromCode, ...livePromos(list, today).map(toPublicPromo)];
  } catch {
    console.error("[promos] Could not load promotions from the database.");
    return fromCode;
  }
}
