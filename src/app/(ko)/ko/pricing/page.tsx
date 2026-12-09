import { intlMetadata } from "@/components/intl/meta";
import { PricingPage } from "@/components/intl/pages/PricingPage";
import { ko as t } from "@/content/ko";

export const metadata = intlMetadata(t, "pricing");

/** Korean: the shared page in src/components/intl/pages/PricingPage.tsx. */
export default function Page() {
  return <PricingPage t={t} />;
}
