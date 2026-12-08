import { intlMetadata } from "@/components/intl/meta";
import { QuotePage } from "@/components/intl/pages/QuotePage";
import { tl as t } from "@/content/tl";

export const metadata = intlMetadata(t, "quote");

/** Tagalog: the shared page in src/components/intl/pages/QuotePage.tsx. */
export default function Page() {
  return <QuotePage t={t} />;
}
