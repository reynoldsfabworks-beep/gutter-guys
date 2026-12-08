import { intlMetadata } from "@/components/intl/meta";
import { QuotePage } from "@/components/intl/pages/QuotePage";
import { hi as t } from "@/content/hi";

export const metadata = intlMetadata(t, "quote");

/** Hindi: the shared page in src/components/intl/pages/QuotePage.tsx. */
export default function Page() {
  return <QuotePage t={t} />;
}
