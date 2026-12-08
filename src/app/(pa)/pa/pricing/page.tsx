import { intlMetadata } from "@/components/intl/meta";
import { PricingPage } from "@/components/intl/pages/PricingPage";
import { pa as t } from "@/content/pa";

export const metadata = intlMetadata(t, "pricing");

/** Punjabi: the shared page in src/components/intl/pages/PricingPage.tsx. */
export default function Page() {
  return <PricingPage t={t} />;
}
