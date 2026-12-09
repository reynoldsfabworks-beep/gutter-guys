import { business } from "@config/business";
import { BrandSign } from "@/components/brand/Logo";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { comma } from "@/components/intl/meta";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import { CheckIcon } from "@/components/ui/icons";
import { fill, type Translation } from "@/content/i18n";
import { pathFor } from "@/lib/i18n";

/**
 * A translated About page: Jacob's story, his promises and which Gutter
 * Guys this is. The story and promises are config/business.ts in the
 * page's language; a section shows only while the English one does.
 */
export function AboutPage({ t }: { t: Translation }) {
  const copy = t.pages.about;
  const w = t.about;
  const name = business.name;
  const story = (business.aboutStory?.length ?? 0) > 0 ? w.story : [];
  const promises = (business.commitments?.length ?? 0) > 0 ? w.commitments : [];
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={t.eyebrow}
        trail={[{ name: copy.title, path: pathFor(t.lang, "about") }]}
        home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
        note={<EnglishOnly t={t} />}
        aside={
          <BrandSign location={`${t.lang}-about-sign`} className="w-full" />
        }
      >
        <Actions t={t} location="about-intro" />
      </PageIntro>

      {story.length > 0 ? (
        <Section id="story" heading={fill(w.storyHeading, { name })}>
          <div className="prose-gg max-w-3xl">
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {business.founder ? (
              <p className="font-semibold">
                <Keep>{business.founder.name}</Keep>
                {comma(t)}
                {w.founderTitle}
              </p>
            ) : null}
          </div>
        </Section>
      ) : null}

      {promises.length > 0 ? (
        <Section id="values" heading={w.valuesHeading} tone="off-white">
          <ul className="grid gap-6 md:grid-cols-3">
            {promises.map((v) => (
              <li
                key={v.title}
                className="rounded-card bg-white p-6 ring-1 ring-line"
              >
                <span className="grid size-10 place-items-center rounded-full bg-sky">
                  <CheckIcon className="size-5" />
                </span>
                <h3 className="mt-4 text-xl">{v.title}</h3>
                <p className="mt-2 text-steel">{v.body}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section id="name" heading={fill(w.nameHeading, { name })}>
        <p className="max-w-3xl text-lg">
          <Fill
            text={w.nameBody}
            name={<Keep>{name}</Keep>}
            city={<Keep>{business.baseCity}</Keep>}
            state={business.state}
            phone={
              <Keep className="whitespace-nowrap">
                {business.phone.display}
              </Keep>
            }
          />
          {business.legalName ? (
            <>
              {t.lang === "zh" ? "" : " "}
              <Fill
                text={w.legalName}
                legal={<Keep>{business.legalName}</Keep>}
              />
            </>
          ) : null}
        </p>
      </Section>

      <CtaBand
        location={`${t.lang}-about-cta`}
        heading={t.home.ctaHeading}
        body={t.home.ctaBody}
        actions={<Actions t={t} location="about-cta" />}
      />
    </>
  );
}
