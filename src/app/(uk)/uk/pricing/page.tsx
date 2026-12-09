import { intlMetadata } from "@/components/intl/meta";
import { PricingPage } from "@/components/intl/pages/PricingPage";
import { uk as t } from "@/content/uk";

export const metadata = intlMetadata(t, "pricing");

/** Ukrainian: the shared page in src/components/intl/pages/PricingPage.tsx. */
export default function Page() {
  return <PricingPage t={t} />;
}
