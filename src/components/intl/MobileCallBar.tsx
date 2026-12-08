import Link from "next/link";
import { business } from "@config/business";
import { CallLink } from "@/components/ui/CallLink";
import { TextLink } from "@/components/ui/TextLink";
import { MessageIcon, PhoneIcon } from "@/components/ui/icons";
import type { Translation } from "@/content/i18n";
import { ctaIntl } from "@/lib/ctaIntl";
import { jobsOnline } from "@/lib/cta";
import { englishTextBody } from "@/lib/textBody";

/** The phone bar on the translated pages: call, text, see the price. */
export function MobileCallBar({ t }: { t: Translation }) {
  const cta = ctaIntl(t);
  const online = jobsOnline();
  const solid =
    "flex min-h-12 items-center justify-center gap-2 rounded-lg bg-sky px-2 font-semibold text-navy no-underline";
  const line =
    "flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-white px-2 font-semibold text-white no-underline";
  return (
    <nav
      aria-label={t.ui.callBarLabel}
      className="mobile-call-bar surface-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden"
    >
      <div
        className={`grid gap-2 ${business.phone.texts ? "grid-cols-3" : "grid-cols-2"}`}
      >
        <CallLink
          location={`${t.lang}-mobile-bar`}
          className={online ? line : solid}
        >
          <PhoneIcon className="size-5" />
          <span>{t.ui.call}</span>
        </CallLink>
        {business.phone.texts ? (
          <TextLink
            location={`${t.lang}-mobile-bar`}
            body={englishTextBody}
            className={line}
          >
            <MessageIcon className="size-5" />
            <span>{t.ui.text}</span>
          </TextLink>
        ) : null}
        <Link
          href={cta.href}
          hrefLang={cta.english ? "en" : undefined}
          className={`${online ? solid : line} text-center leading-tight`}
        >
          {online ? t.ui.seePrice : t.ui.getQuote}
        </Link>
      </div>
    </nav>
  );
}
