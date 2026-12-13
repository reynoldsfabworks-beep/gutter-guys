import type { Lang } from "@config/languages";
import { PromoButton } from "@/components/promos/PromoButton";
import { festiveNow } from "@/lib/festive";
import { publicPromos } from "@/lib/publicPromos";

/** Adds a period when the headline has no ending mark, so the body reads on. */
const withStop = (s: string) => (/[.!?:]$/.test(s) ? s : `${s}.`);

/**
 * The newest running promotion set to show as a bar, at the top of every
 * page. Nothing shows when none is running. In the holiday season
 * (config/promos.ts) the bar is red with a snowflake.
 *
 * On a translated page (`lang` set) the promotion is still shown, in
 * English as it was written and marked as English, without its button: the
 * button's page is in English, and the page has its own call and quote
 * buttons.
 */
export async function PromoBanner({ lang }: { lang?: Lang } = {}) {
  const promo = (await publicPromos()).find((p) => p.place !== "home");
  if (!promo) return null;
  const festive = await festiveNow();
  const translated = lang !== undefined;
  return (
    <aside
      aria-label="Current offer"
      {...(translated ? { lang: "en-US", dir: "ltr" } : {})}
      className={
        festive ? "surface-dark bg-berry text-white" : "bg-sky text-navy"
      }
    >
      <p className="mx-auto max-w-6xl px-4 py-2.5 text-center sm:px-6">
        {festive ? <Snowflake /> : null}
        <strong>
          {promo.body ? withStop(promo.headline) : promo.headline}
        </strong>
        {promo.body ? ` ${promo.body}` : ""}
        {translated ? null : (
          <>
            {" "}
            <PromoButton
              link={promo.link}
              headline={promo.headline}
              className={`font-semibold whitespace-nowrap underline ${festive ? "text-white" : "text-navy"}`}
            />
          </>
        )}
      </p>
    </aside>
  );
}

/** A small decorative snowflake before the holiday offer. */
function Snowflake() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="mr-1.5 inline-block size-4 align-[-0.125em]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10.5l4-.6-1.5-3.7M20 10.5l-4-.6 1.5-3.7M4 13.5l4 .6-1.5 3.7M20 13.5l-4 .6 1.5 3.7" />
    </svg>
  );
}
