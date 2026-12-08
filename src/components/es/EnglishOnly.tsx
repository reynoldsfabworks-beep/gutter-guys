import { ui } from "@/content/es/ui";

/**
 * The plain note that calls, texts and visits are in English. On every
 * Spanish page, before anyone calls.
 */
export function EnglishOnly({
  tone = "dark",
  detail = false,
  className = "",
}: {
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
      className={`max-w-2xl rounded-card border-2 px-4 py-3 ${colors} ${className}`}
    >
      <p className="font-semibold">{ui.englishOnly.full}</p>
      {detail ? <p className="mt-1">{ui.englishOnly.detail}</p> : null}
    </div>
  );
}
