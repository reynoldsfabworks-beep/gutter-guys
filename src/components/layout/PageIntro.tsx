import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { brandLine } from "@/content/pages";
import type { Crumb } from "@/lib/schema";
import { formatDate } from "@/lib/site";

type PageIntroProps = {
  heading: string;
  /** The 40-60 word answer that opens every page. */
  answer: string;
  trail?: Crumb[];
  /** Small line above the H1. Defaults to the brand line. */
  eyebrow?: string;
  lastUpdated?: string;
  children?: ReactNode;
  /** Optional art on the right (decorative). */
  aside?: ReactNode;
  /** A note under the answer, e.g. that calls are in English. */
  note?: ReactNode;
  /** First breadcrumb, for the Spanish pages. */
  home?: Crumb;
  /** "Last updated" in the page's language. */
  updatedLabel?: string;
};

/** Navy page header: breadcrumbs, H1, answer-first opener and actions. */
export function PageIntro({
  heading,
  answer,
  trail,
  eyebrow = brandLine,
  lastUpdated,
  children,
  aside,
  home,
  note,
  updatedLabel = "Last updated",
}: PageIntroProps) {
  return (
    <div className="page-top surface-dark bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pb-16">
        {trail ? <Breadcrumbs trail={trail} home={home} /> : null}
        <div
          className={`mt-8 grid items-center gap-10 ${aside ? "lg:grid-cols-[1.6fr_1fr]" : ""}`}
        >
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.14em] text-steel-light uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-4xl text-white sm:text-5xl">{heading}</h1>
            <p className="mt-5 text-lg text-white sm:text-xl" data-answer>
              {answer}
            </p>
            {note ? <div className="mt-6">{note}</div> : null}
            {lastUpdated ? (
              <p className="mt-4 text-sm text-steel-light">
                {updatedLabel}{" "}
                <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
              </p>
            ) : null}
            {children ? (
              <div className="mt-7 flex flex-wrap gap-3">{children}</div>
            ) : null}
          </div>
          {aside ? <div className="hidden lg:block">{aside}</div> : null}
        </div>
      </div>
    </div>
  );
}
