import Link from "next/link";
import { business } from "@config/business";
import { homeZones, offers, tripFees } from "@config/offers";
import { enabledServices } from "@config/services";
import { AccionesEs } from "@/components/es/ButtonsEs";
import { EnglishOnly } from "@/components/es/EnglishOnly";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { Keep } from "@/components/ui/Keep";
import { quotedMinimum } from "@/lib/startingPrice";
import { ofertasEs } from "@/content/es/offers";
import { eyebrowEs, paginasEs } from "@/content/es/pages";
import { serviciosEs } from "@/content/es/services";
import { ui } from "@/content/es/ui";
import { ctaEs } from "@/lib/ctaEs";
import { jobsOnline } from "@/lib/cta";
import { estimate } from "@/lib/estimate";
import { formatMoney, guardStartingPrice, pricesVisible } from "@/lib/format";
import { dollars, fromPrice } from "@/lib/jobPrice";
import { pageMetadata } from "@/lib/seo";
import { zoneMiles } from "@/lib/zipZones";

const copy = paginasEs.precios;

export const metadata = pageMetadata({ ...copy, lang: "es" });

const pisos = (s: 1 | 2 | 3) =>
  s === 3 ? "3 pisos o más" : s === 1 ? "1 piso" : "2 pisos";

const num = (n: number) => n.toLocaleString("en-US");

/** The prices page in Spanish. Every number comes from config, like the English page. */
export default function PreciosPage() {
  const showPrices = pricesVisible();
  const online = jobsOnline();
  const pricing = business.pricing;
  const shown = offers.filter(
    (o) =>
      !o.quiet &&
      ofertasEs[o.id] &&
      (!o.service || enabledServices.some((s) => s.slug === o.service)),
  );
  const guardsFrom = guardStartingPrice();
  const onSite = enabledServices.filter(
    (s) => pricing.quotedOnSite.includes(s.slug) && serviciosEs[s.slug],
  );
  const bookHref = (id: string) => {
    const cta = ctaEs();
    if (!online) return cta;
    return {
      ...cta,
      href: cta.english ? `/book?offer=${id}` : `/es/reservar?offer=${id}`,
    };
  };
  const nearMiles = zoneMiles[Math.max(...homeZones) - 1];
  const zones = ([1, 2, 3, 4] as const).map((z) => ({
    miles:
      z === 1
        ? `Hasta ${zoneMiles[0]} millas`
        : `De ${zoneMiles[z - 2]} a ${zoneMiles[z - 1]} millas`,
    fee: tripFees[z] > 0 ? dollars(tripFees[z]) : "Sin cargo",
  }));
  const sizes = pricing.homeSizes.map((h, i, all) => ({
    id: h.id,
    label:
      i === 0
        ? `Menos de ${num(h.sqft[1])} pies cuadrados`
        : i === all.length - 1
          ? `Más de ${num(h.sqft[0])} pies cuadrados`
          : `De ${num(h.sqft[0])} a ${num(h.sqft[1])} pies cuadrados`,
  }));
  const tones = ["white", "off-white"] as const;
  let n = 0;
  const nextTone = () => tones[n++ % 2];

  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={eyebrowEs}
        trail={[{ name: copy.title, path: copy.path }]}
        home={{ name: ui.breadcrumbHome, path: "/es" }}
        note={<EnglishOnly />}
      >
        <AccionesEs location="precios-intro" />
      </PageIntro>

      {showPrices ? (
        <Section
          id="precios-iniciales"
          heading="Precios iniciales"
          intro={
            online
              ? "El precio más bajo de cada trabajo. Su precio exacto aparece al reservar, antes de pagar nada."
              : "El precio más bajo de cada trabajo. Le confirmamos su precio exacto antes de empezar."
          }
          tone={nextTone()}
        >
          <div
            className="table-wrap"
            role="region"
            aria-label="Precio inicial de cada trabajo"
            tabIndex={0}
          >
            <table className="w-full text-left">
              <caption className="sr-only">
                Precio inicial de cada servicio
              </caption>
              <thead>
                <tr className="border-b-2 border-navy">
                  <th scope="col" className="py-3 pr-4">
                    Servicio
                  </th>
                  <th scope="col" className="py-3 pr-4">
                    Desde
                  </th>
                  <th scope="col" className="py-3">
                    Cómo se cobra
                  </th>
                </tr>
              </thead>
              <tbody>
                {shown.map((o) => {
                  const link = bookHref(o.id);
                  return (
                    <tr key={o.id} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-semibold">
                        <Link
                          href={link.href}
                          hrefLang={link.english ? "en" : undefined}
                          className="underline"
                        >
                          {ofertasEs[o.id].name}
                        </Link>
                      </th>
                      <td className="py-3 pr-4 font-display text-lg whitespace-nowrap">
                        <Keep>{dollars(fromPrice(o))}</Keep>
                      </td>
                      <td className="py-3">{ofertasEs[o.id].blurb}</td>
                    </tr>
                  );
                })}
                {guardsFrom !== null ? (
                  <tr className="border-b border-line">
                    <th scope="row" className="py-3 pr-4 font-semibold">
                      {serviciosEs["gutter-guard-installation"].name}
                    </th>
                    <td className="py-3 pr-4 font-display text-lg whitespace-nowrap">
                      <Keep>{formatMoney(guardsFrom)}</Keep>
                    </td>
                    <td className="py-3">
                      Según el tamaño de la casa y los pisos, con la limpieza
                      incluida.
                    </td>
                  </tr>
                ) : null}
                {onSite.map((s) => {
                  const minimo = quotedMinimum(s.slug);
                  return (
                    <tr key={s.slug} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-semibold">
                        {serviciosEs[s.slug].name}
                      </th>
                      {minimo !== null ? (
                        <td className="py-3 pr-4 font-display text-lg whitespace-nowrap">
                          <Keep>{formatMoney(minimo)}</Keep>
                        </td>
                      ) : (
                        <td className="py-3 pr-4">{ui.quoted}</td>
                      )}
                      <td className="py-3">
                        {minimo !== null ? (
                          <>
                            El precio se da por trabajo después de verlo, en
                            fotos o en persona, con un mínimo de{" "}
                            <Keep>{formatMoney(minimo)}</Keep>.
                          </>
                        ) : (
                          "El precio se da después de ver el trabajo, en fotos o en persona."
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {online ? (
            <p className="mt-4 text-muted">
              Los enlaces abren el formulario de reserva
              {ctaEs().english ? " (en inglés)" : ""}.
            </p>
          ) : null}
        </Section>
      ) : null}

      {showPrices ? (
        <Section
          id="canaletas"
          heading="¿Cuánto cuesta limpiar las canaletas?"
          intro={
            online
              ? "Totales típicos de una limpieza según el tamaño de la casa, sin extras. Ponga el tamaño de su casa al reservar para ver su precio exacto."
              : "Rangos típicos de una limpieza normal. Su precio puede ser más alto o más bajo después de ver la casa."
          }
          tone={nextTone()}
        >
          <div
            className="table-wrap"
            role="region"
            aria-label="Precios típicos de limpieza de canaletas"
            tabIndex={0}
          >
            <table>
              <caption>
                Precios típicos de limpieza de canaletas según el tamaño de la
                casa
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tamaño de la casa</th>
                  {([1, 2, 3] as const).map((s) => (
                    <th key={s} scope="col">
                      {pisos(s)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizes.map((h) => (
                  <tr key={h.id}>
                    <th scope="row">{h.label}</th>
                    {([1, 2, 3] as const).map((s) => {
                      const r = estimate(pricing, {
                        stories: s,
                        size: { kind: "home", id: h.id },
                        addOns: {},
                      });
                      return (
                        <td key={s}>
                          {r ? (
                            <Keep>
                              {formatMoney(r.total[0])} a{" "}
                              {formatMoney(r.total[1])}
                            </Keep>
                          ) : (
                            "Llame"
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl">
            Trabajo mínimo: <Keep>{formatMoney(pricing.minimumJob)}</Keep>.
          </p>
        </Section>
      ) : null}

      {showPrices ? (
        <Section
          id="cargo-por-distancia"
          heading="¿Hay cargo por distancia?"
          intro={`Solo para casas a más de ${nearMiles} millas de ${business.baseCity}, en línea recta hasta su código postal. ${online ? "La página de reservas lo suma por usted." : "Lo incluimos en su precio."} Se cobra una vez por visita.`}
          tone={nextTone()}
        >
          <div
            className="table-wrap max-w-xl"
            role="region"
            aria-label="Cargo por distancia"
            tabIndex={0}
          >
            <table className="w-full text-left">
              <caption className="sr-only">
                Cargo por distancia desde {business.baseCity}
              </caption>
              <thead>
                <tr className="border-b-2 border-navy">
                  <th scope="col" className="py-3 pr-4">
                    Distancia desde {business.baseCity}
                  </th>
                  <th scope="col" className="py-3">
                    Cargo
                  </th>
                </tr>
              </thead>
              <tbody>
                {zones.map((z) => (
                  <tr key={z.miles} className="border-b border-line">
                    <th scope="row" className="py-3 pr-4 font-normal">
                      {z.miles}
                    </th>
                    <td className="py-3">
                      <Keep>{z.fee}</Keep>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ) : null}

      {business.guarantee && business.es.guarantee ? (
        <Section
          id="promesa"
          heading={business.es.guarantee.short}
          tone={nextTone()}
        >
          <p className="max-w-3xl text-lg">{business.es.guarantee.detail}</p>
        </Section>
      ) : null}

      <CtaBand
        location="es-precios-cta"
        heading="Vea su precio exacto"
        body="Elija el trabajo y vea su precio antes de reservar, o llámenos o mándenos un texto. Atendemos en inglés."
        actions={<AccionesEs location="precios-cta" />}
      />
    </>
  );
}
