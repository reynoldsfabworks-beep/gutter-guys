import { intlMetadata } from "@/components/intl/meta";
import { PricingPage } from "@/components/intl/pages/PricingPage";
import { hi as t } from "@/content/hi";

export const metadata = intlMetadata(t, "pricing");

/** Hindi: the shared page in src/components/intl/pages/PricingPage.tsx. */
export default function Page() {
  return <PricingPage t={t} />;
}
