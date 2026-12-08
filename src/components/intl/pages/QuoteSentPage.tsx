import Link from "next/link";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { PageIntro } from "@/components/layout/PageIntro";
import type { Translation } from "@/content/i18n";
import { pathFor } from "@/lib/i18n";

/** Confirmation for quote requests sent without JavaScript. Not for search results. */
export function QuoteSentPage({ t }: { t: Translation }) {
  const copy = t.pages.quoteSent;
  return (
    <PageIntro
      heading={copy.heading}
      answer={copy.answer}
      eyebrow={t.eyebrow}
      home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
      note={<EnglishOnly t={t} />}
    >
      <Actions t={t} location="quote-sent" book={false} />
      <Link
        href={pathFor(t.lang, "services")}
        className="inline-flex min-h-12 items-center rounded-lg border-2 border-white px-5 font-semibold text-white no-underline hover:bg-white hover:text-navy"
      >
        {t.quoteSent.servicesLink}
      </Link>
    </PageIntro>
  );
}
