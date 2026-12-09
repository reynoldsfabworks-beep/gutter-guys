import { intlMetadata } from "@/components/intl/meta";
import { QuotePage } from "@/components/intl/pages/QuotePage";
import { fr as t } from "@/content/fr";

export const metadata = intlMetadata(t, "quote");

/** French: the shared page in src/components/intl/pages/QuotePage.tsx. */
export default function Page() {
  return <QuotePage t={t} />;
}
