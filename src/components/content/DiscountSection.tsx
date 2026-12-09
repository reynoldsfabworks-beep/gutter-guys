import { Section } from "@/components/layout/Section";
import { ShieldIcon } from "@/components/ui/icons";

/**
 * The senior, military and first responder discount as a page section, in
 * any language. Shows nothing while the discount is off (empty heading).
 */
export function DiscountSection({
  heading,
  who,
  how,
  tone,
}: {
  heading: string;
  who: string;
  how: string;
  tone: "white" | "off-white";
}) {
  if (!heading) return null;
  return (
    <Section id="discount" heading={heading} tone={tone}>
      <div className="flex max-w-3xl items-start gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sky text-navy">
          <ShieldIcon className="size-6" />
        </span>
        <div>
          <p className="text-lg">{who}</p>
          <p
            className={`mt-3 ${tone === "off-white" ? "text-muted" : "text-steel"}`}
          >
            {how}
          </p>
        </div>
      </div>
    </Section>
  );
}
