import { intlMetadata } from "@/components/intl/meta";
import { PricingPage } from "@/components/intl/pages/PricingPage";
import { ar as t } from "@/content/ar";

export const metadata = intlMetadata(t, "pricing");

/** Arabic: the shared page in src/components/intl/pages/PricingPage.tsx. */
export default function Page() {
  return <PricingPage t={t} />;
}
