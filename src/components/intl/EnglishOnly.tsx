import type { Translation } from "@/content/i18n";

/**
 * The plain note that calls, texts and visits are in English. On every
 * translated page, before anyone calls. scripts/check-html.mjs looks for
 * data-english-only on every translated page.
 */
export function EnglishOnly({
  t,
  tone = "dark",
  detail = false,
  className = "",
}: {
  t: Translation;
  tone?: "dark" | "light";
  /** Add the line about the text message being in English. */
  detail?: boolean;
  className?: string;
}) {
  const colors =
    tone === "dark"
      ? "border-white/30 bg-navy-deep text-white"
      : "border-navy/20 bg-off-white text-navy";
  return (
    <div
      role="note"
      data-english-only=""
      className={`max-w-2xl rounded-card border-2 px-4 py-3 ${colors} ${className}`}
    >
      <p className="font-semibold">{t.ui.englishOnly.full}</p>
      {detail ? <p className="mt-1">{t.ui.englishOnly.detail}</p> : null}
    </div>
  );
}
